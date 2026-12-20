#!/usr/bin/env python3
"""Build-time logic-check runner (build 203).

Reads a JSON list of jobs from stdin. Each job: {"code": str, "cases": [{"set": {...}, "call": str}]}.
For each job it prints one JSON line: [{"out": str, "callOut": str|null, "error": str}].

This mirrors the Python in js/python-worker.js (the browser worker). The
checker uses it to prove that model solutions pass every hidden case and that
wrong logic that copies the default output fails at least one case.
"""

import ast
import builtins
import copy
import io
import json
import re
import sys
import traceback

builtins.input = lambda prompt="": "Kip"


def literal(value):
    return ast.parse(repr(value), mode="eval").body


class Swap(ast.NodeTransformer):
    def __init__(self, values):
        self.values = values

    def visit_FunctionDef(self, node):
        return node

    def visit_AsyncFunctionDef(self, node):
        return node

    def visit_ClassDef(self, node):
        return node

    def visit_Lambda(self, node):
        return node

    def _swap(self, target, value):
        if isinstance(target, ast.Name) and target.id in self.values and value is not None:
            lit = literal(self.values[target.id])
            if isinstance(value, ast.Call) and isinstance(lit, (ast.List, ast.Tuple)):
                for arg in value.args:
                    if isinstance(arg, (ast.List, ast.Tuple)):
                        arg.elts = lit.elts
                        return value, True
            return lit, True
        if isinstance(target, (ast.Tuple, ast.List)) and isinstance(value, (ast.Tuple, ast.List)):
            if len(target.elts) == len(value.elts):
                changed = False
                for i, elt in enumerate(target.elts):
                    if isinstance(elt, ast.Name) and elt.id in self.values:
                        value.elts[i] = literal(self.values[elt.id])
                        changed = True
                if changed:
                    return value, True
        return value, False

    def visit_Assign(self, node):
        self.generic_visit(node)
        if len(node.targets) == 1:
            value, changed = self._swap(node.targets[0], node.value)
            if changed:
                node.value = value
        return node

    def visit_AnnAssign(self, node):
        self.generic_visit(node)
        value, changed = self._swap(node.target, node.value)
        if changed:
            node.value = value
        return node

    def visit_For(self, node):
        for child in node.body + node.orelse:
            self.visit(child)
        return node


def short_error(raw):
    text = str(raw or "").strip()
    if not text:
        return ""
    lines = text.split("\n")
    last = (lines[-1] if lines else "Python stopped.").strip()
    where = re.search(r'File "<your code>", line (\d+)', text)
    return ("Line " + where.group(1) + ": " + last) if where else last


def clear_figures():
    # Each browser run starts in a fresh worker. Close any matplotlib figures
    # left by an earlier job in this build-time process so `plt.get_fignums()`
    # checks see the same clean state a learner sees.
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is not None:
        try:
            plt.close("all")
        except Exception:
            pass


def run_one(code, case):
    clear_figures()
    values = case.get("set") or {}
    call = case.get("call") or ""
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return {"error": "Python could not read this code."}
    tree = Swap(values).visit(copy.deepcopy(tree))
    ast.fix_missing_locations(tree)
    buf = io.StringIO()
    old = sys.stdout
    namespace = {"__name__": "__main__"}
    error = ""
    try:
        sys.stdout = buf
        exec(compile(tree, "<your code>", "exec"), namespace)
    except BaseException:
        error = short_error(traceback.format_exc())
    finally:
        sys.stdout = old
    out = buf.getvalue()
    call_out = None
    if not error and call:
        buf2 = io.StringIO()
        value = None
        try:
            sys.stdout = buf2
            try:
                code_obj = compile(call, "<check>", "eval")
            except SyntaxError:
                exec(compile(call, "<check>", "exec"), namespace)
            else:
                value = eval(code_obj, namespace)
        except BaseException:
            error = short_error(traceback.format_exc())
        finally:
            sys.stdout = old
        printed = buf2.getvalue()
        if printed.strip():
            call_out = printed
        elif isinstance(value, str):
            call_out = value
        elif value is not None:
            call_out = repr(value)
        else:
            call_out = ""
    return {"out": out, "callOut": call_out, "error": error}


def main():
    jobs = json.load(sys.stdin)
    results = []
    for job in jobs:
        code = job.get("code", "")
        cases = job.get("cases") or []
        base = run_one(code, {"set": None, "call": ""})
        results.append({"base": base, "cases": [run_one(code, c) for c in cases]})
    sys.stdout.write(json.dumps(results))


if __name__ == "__main__":
    main()
