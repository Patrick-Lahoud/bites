// Niche Byte engine: a Python program that checks submitted code, runs hidden
// tests, rejects cop-outs, and classifies the approach with AST + runtime data.
// The same source runs in Pyodide (browser) and in python3 (offline checker).

export const ENGINE_PY = String.raw`
import ast, builtins, copy, io, json, sys, traceback

MAX_LEN = 400

BLOCKED_NAMES = {
    "eval", "exec", "compile", "__import__", "open", "input", "breakpoint",
    "exit", "quit", "help", "globals", "locals", "vars", "dir", "getattr",
    "setattr", "delattr", "memoryview", "credits", "copyright", "license",
}

PURE_CALLS = {
    "sum", "max", "min", "len", "sorted", "list", "set", "dict", "tuple",
    "str", "int", "float", "bool", "abs", "round", "reversed", "enumerate",
    "zip", "map", "filter", "any", "all", "range", "pow", "divmod", "bin",
    "hex", "oct", "ord", "chr", "repr", "format", "isinstance", "issubclass",
    "type", "iter", "next", "slice", "frozenset", "bytes",
}

MUTATING_METHODS = {
    "append", "extend", "insert", "remove", "pop", "sort", "reverse", "clear",
    "update", "add", "discard", "setdefault", "appendleft", "extendleft",
    "rotate", "popleft",
}

MUTATING_FUNCS = {"append", "extend", "insert", "remove", "pop", "clear", "update", "add", "discard", "sort", "reverse"}

BIN_OPS = {
    ast.Add: "add", ast.Sub: "sub", ast.Mult: "mul", ast.Div: "div",
    ast.FloorDiv: "floordiv", ast.Mod: "mod", ast.Pow: "pow",
    ast.MatMult: "matmul", ast.BitAnd: "bitand", ast.BitOr: "bitor",
    ast.BitXor: "bitxor", ast.LShift: "lshift", ast.RShift: "rshift",
}

UNARY_OPS = {ast.USub: "neg", ast.UAdd: "pos", ast.Invert: "invert", ast.Not: "not"}

CMP_OPS = {
    ast.Eq: "eq", ast.NotEq: "ne", ast.Lt: "lt", ast.Gt: "gt",
    ast.LtE: "le", ast.GtE: "ge", ast.In: "in", ast.NotIn: "notin",
    ast.Is: "is", ast.IsNot: "isnot",
}

BOOL_OPS = {ast.And: "and", ast.Or: "or"}


def _short(value, limit=80):
    try:
        text = repr(value)
    except Exception:
        text = "<value>"
    if len(text) > limit:
        text = text[: limit - 3] + "..."
    return text


def _call_label(name, args):
    parts = [_short(a, 36) for a in args]
    return name + "(" + ", ".join(parts) + ")"


def _call_name(node):
    func = node.func if isinstance(node, ast.Call) else None
    if isinstance(func, ast.Name):
        return func.id
    if isinstance(func, ast.Attribute):
        return func.attr
    return ""


def _target_names(target):
    names = []
    if isinstance(target, ast.Name):
        names.append(target.id)
    elif isinstance(target, (ast.Tuple, ast.List)):
        for elt in target.elts:
            names.extend(_target_names(elt))
    elif isinstance(target, ast.Starred):
        names.extend(_target_names(target.value))
    return names


def _literal_constant(node):
    if isinstance(node, ast.Constant):
        return True
    if isinstance(node, (ast.List, ast.Tuple, ast.Set)):
        return all(_literal_constant(x) for x in node.elts)
    if isinstance(node, ast.Dict):
        return all((k is None or _literal_constant(k)) and _literal_constant(v) for k, v in zip(node.keys, node.values))
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.USub, ast.UAdd)) and isinstance(node.operand, ast.Constant):
        return isinstance(node.operand.value, (int, float, complex))
    return False


def _literal_false(node):
    if isinstance(node, ast.Constant):
        return not bool(node.value)
    if isinstance(node, (ast.List, ast.Tuple, ast.Set, ast.Dict)):
        return len(node.elts if hasattr(node, "elts") else node.keys) == 0
    return False


def _is_negative(node):
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
        if isinstance(node.operand, ast.Constant) and isinstance(node.operand.value, (int, float)):
            return node.operand.value >= 0
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)) and node.value < 0:
        return True
    return False


def _check_code(code, task):
    func = task["func"]
    allowed = set(task.get("imports") or [])
    tree = ast.parse(code)
    module_roots = set()
    imported_bindings = {}

    # Top level: only imports, helper defs, the main def and a docstring.
    for i, stmt in enumerate(tree.body):
        if isinstance(stmt, (ast.Import, ast.ImportFrom)):
            continue
        if isinstance(stmt, (ast.FunctionDef, ast.AsyncFunctionDef)):
            continue
        if i == 0 and isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Constant) and isinstance(stmt.value.value, str):
            continue
        return "Put all of your code inside the function. Only imports and helper functions belong outside it."

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                root = alias.name.split(".")[0]
                if root not in allowed:
                    if allowed:
                        return "This task only allows these imports: " + ", ".join(sorted(allowed)) + "."
                    return "This task does not allow imports. Use plain Python."
                module_roots.add(root)
                imported_bindings[alias.asname or root] = root
        elif isinstance(node, ast.ImportFrom):
            if node.level or not node.module:
                return "Relative imports are not allowed."
            root = node.module.split(".")[0]
            if root not in allowed:
                if allowed:
                    return "This task only allows these imports: " + ", ".join(sorted(allowed)) + "."
                return "This task does not allow imports. Use plain Python."
            if any(alias.name == "*" for alias in node.names):
                return "Star imports are not allowed."
            module_roots.add(root)
            for alias in node.names:
                imported_bindings[alias.asname or alias.name] = root + "." + alias.name

    builtin_names = set(dir(builtins))

    for node in ast.walk(tree):
        if isinstance(node, ast.Name):
            name = node.id
            if name in BLOCKED_NAMES:
                if name in ("eval", "exec", "compile", "__import__"):
                    return "eval, exec, compile and __import__ are not allowed. Write real code that does the task."
                if name in ("open", "input"):
                    return "Reading files or typing input is not allowed. Work only with the function arguments."
                if name in ("getattr", "setattr", "delattr", "globals", "locals", "vars", "dir"):
                    return "Looking up hidden attributes or global state is not allowed."
                return "That built-in is not allowed here. Write real code that does the task."
            if name.startswith("__") or name.endswith("__"):
                return "Private and double-underscore names are not allowed."
        elif isinstance(node, ast.Attribute):
            if node.attr.startswith("_"):
                return "Private and double-underscore attributes are not allowed."
        elif isinstance(node, ast.Call):
            name = _call_name(node)
            if name == "print":
                return "Do not use print(). Return the answer with return."
        elif isinstance(node, ast.Global):
            return "Do not use global variables."
        elif isinstance(node, ast.ClassDef):
            return "Define a function, not a class."

    # Find the main function and check helpers.
    main = None
    helpers = []
    for stmt in tree.body:
        if isinstance(stmt, ast.AsyncFunctionDef):
            if stmt.name == func:
                return "Write a normal def function, not an async function."
            helpers.append(stmt)
        elif isinstance(stmt, ast.FunctionDef):
            if stmt.name == func:
                if main is not None:
                    return "Define " + func + " only once."
                main = stmt
            else:
                helpers.append(stmt)
        elif isinstance(stmt, ast.Import) or isinstance(stmt, ast.ImportFrom):
            continue
        elif isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Constant) and isinstance(stmt.value.value, str):
            continue
        else:
            return "Put all of your code inside the function."
    nested_helpers = []
    for node in ast.walk(main or tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node is not main and node not in helpers:
            nested_helpers.append(node)
    all_helpers = helpers + nested_helpers
    if main is None:
        return "Define a function named " + func + "."

    # Check assignments that monkeypatch built-ins or attributes.
    for node in ast.walk(tree):
        if isinstance(node, ast.Assign):
            targets = node.targets
        elif isinstance(node, (ast.AugAssign, ast.AnnAssign)):
            targets = [node.target]
        elif isinstance(node, ast.Delete):
            targets = node.targets
        else:
            continue
        for target in targets:
            if isinstance(target, ast.Attribute):
                return "Changing attributes on objects (monkeypatching) is not allowed."
            if isinstance(target, ast.Name):
                if target.id in builtin_names or target.id in module_roots or target.id in imported_bindings:
                    return "Do not replace Python built-ins or imported names."
        if isinstance(node, ast.Delete):
            for target in targets:
                if isinstance(target, ast.Name) and target.id in builtin_names:
                    return "Do not remove Python built-ins."

    # Imported names must really be used.
    loads = [n.id for n in ast.walk(tree) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)]
    load_set = set(loads)
    for binding, full in imported_bindings.items():
        if binding not in load_set:
            return "The import '" + binding + "' is not used. Remove it."
    for helper in all_helpers:
        used_outside = False
        for node in ast.walk(tree):
            if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Load) and node.id == helper.name:
                # Ignore a recursive call that lives only inside the helper itself.
                inside = False
                for sub in ast.walk(helper):
                    if sub is node:
                        inside = True
                        break
                if not inside:
                    used_outside = True
                    break
        if not used_outside:
            return "The helper function '" + helper.name + "' is never used. Remove it."

    body = main.body
    params = [a.arg for a in main.args.posonlyargs + main.args.args + main.args.kwonlyargs]
    if main.args.vararg:
        params.append(main.args.vararg.arg)
    if main.args.kwarg:
        params.append(main.args.kwarg.arg)
    if not params:
        return "This task needs a function that takes input arguments."
    if not any(p in load_set for p in params):
        return "This function does not use its input. Compute the answer from the arguments."

    # Junk branches and dead statements.
    for node in ast.walk(main):
        if isinstance(node, (ast.If, ast.While)) and _literal_false(node.test):
            return "Remove the dead branch: its condition is never true."
        if isinstance(node, ast.Expr):
            if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str) and node is body[0]:
                continue
            if isinstance(node.value, ast.Constant):
                return "Remove the dead line: it does nothing."
            if isinstance(node.value, ast.Call):
                cname = _call_name(node.value)
                if cname in PURE_CALLS and cname not in MUTATING_FUNCS:
                    return "Remove the dead line: the result of that call is never used."
            elif not isinstance(node.value, (ast.Call, ast.Await, ast.Yield, ast.YieldFrom)):
                return "Remove the dead line: it does nothing."

    # Statements after return, raise, break or continue are dead.
    def check_body(statements):
        stopped = False
        for stmt in statements:
            if stopped:
                return "Remove the dead code after return."
            if isinstance(stmt, (ast.Return, ast.Raise, ast.Break, ast.Continue)):
                stopped = True
            for field in ("body", "orelse", "finalbody"):
                child = getattr(stmt, field, None)
                if isinstance(child, list) and child and isinstance(child[0], ast.stmt):
                    problem = check_body(child)
                    if problem:
                        return problem
            if isinstance(stmt, ast.Try):
                for handler in stmt.handlers:
                    problem = check_body(handler.body)
                    if problem:
                        return problem
        return None

    dead = check_body([s for s in tree.body if isinstance(s, (ast.FunctionDef, ast.AsyncFunctionDef))] ) if False else None
    for fn_node in [main] + all_helpers:
        problem = check_body(fn_node.body)
        if problem:
            return problem

    # Local variables that are set but never read are junk.
    assigned = set()
    for fn_node in [main] + all_helpers:
        for node in ast.walk(fn_node):
            if isinstance(node, ast.Assign):
                for target in node.targets:
                    for name in _target_names(target):
                        if not name.startswith("_"):
                            assigned.add(name)
            elif isinstance(node, (ast.AugAssign, ast.AnnAssign)):
                if isinstance(node.target, ast.Name) and not node.target.id.startswith("_"):
                    assigned.add(node.target.id)
            elif isinstance(node, ast.NamedExpr):
                if isinstance(node.target, ast.Name) and not node.target.id.startswith("_"):
                    assigned.add(node.target.id)
    read_names = set(loads)
    for node in ast.walk(tree):
        if isinstance(node, ast.AugAssign) and isinstance(node.target, ast.Name):
            read_names.add(node.target.id)
        if isinstance(node, ast.AnnAssign) and node.value is not None and isinstance(node.target, ast.Name):
            read_names.add(node.target.id)
    for name in sorted(assigned):
        if name not in read_names and name not in imported_bindings and name not in builtin_names:
            return "The variable '" + name + "' is set but never used. Remove it."

    # Hardcoded answer tables: many equality checks against input literals.
    param_set = set(params)
    literal_checks = set()
    for node in ast.walk(main):
        if isinstance(node, ast.Compare) and len(node.ops) == 1 and isinstance(node.ops[0], ast.Eq):
            left, right = node.left, node.comparators[0]
            obj, lit = (left, right) if isinstance(left, ast.Name) and left.id in param_set else (right, left)
            if isinstance(obj, ast.Name) and obj.id in param_set and _literal_constant(lit):
                literal_checks.add(ast.dump(lit))
    if len(literal_checks) >= 4:
        return "This looks like hardcoded answers. Compute the result from the input."

    return tree


def _features(tree, func, runtime_names, recursion_runtime):
    feats = set()
    extra_defs = []
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name != func:
            extra_defs.append(node.name)
    if extra_defs:
        feats.add("ast:helper")

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                feats.add("mod:" + alias.name.split(".")[0])
        elif isinstance(node, ast.ImportFrom):
            if node.module:
                feats.add("mod:" + node.module.split(".")[0])
                for alias in node.names:
                    if alias.name != "*":
                        feats.add("import:" + alias.name)

    class Visitor(ast.NodeVisitor):
        def visit_Call(self, node):
            name = _call_name(node)
            if name:
                feats.add("call:" + name)
            self.generic_visit(node)

        def visit_Attribute(self, node):
            feats.add("attr:" + node.attr)
            self.generic_visit(node)

        def visit_ListComp(self, node):
            feats.add("ast:comp-list")
            self.generic_visit(node)

        def visit_SetComp(self, node):
            feats.add("ast:comp-set")
            self.generic_visit(node)

        def visit_DictComp(self, node):
            feats.add("ast:comp-dict")
            self.generic_visit(node)

        def visit_GeneratorExp(self, node):
            feats.add("ast:comp-gen")
            self.generic_visit(node)

        def visit_For(self, node):
            feats.add("ast:for")
            self.generic_visit(node)

        def visit_AsyncFor(self, node):
            feats.add("ast:for")
            self.generic_visit(node)

        def visit_While(self, node):
            feats.add("ast:while")
            self.generic_visit(node)

        def visit_If(self, node):
            feats.add("ast:if")
            self.generic_visit(node)

        def visit_IfExp(self, node):
            feats.add("ast:ternary")
            self.generic_visit(node)

        def visit_Lambda(self, node):
            feats.add("ast:lambda")
            self.generic_visit(node)

        def visit_Try(self, node):
            feats.add("ast:try")
            self.generic_visit(node)

        def visit_Raise(self, node):
            feats.add("ast:raise")
            self.generic_visit(node)

        def visit_With(self, node):
            feats.add("ast:with")
            self.generic_visit(node)

        def visit_Return(self, node):
            if isinstance(node.value, (ast.Tuple, ast.List)) and len(node.value.elts) > 1:
                feats.add("ast:multi-return")
            self.generic_visit(node)

        def visit_Assign(self, node):
            feats.add("ast:assign")
            for target, value in zip(node.targets, [node.value] * len(node.targets)):
                if isinstance(target, (ast.Tuple, ast.List)):
                    feats.add("ast:tuple-unpack")
                    if isinstance(value, (ast.Tuple, ast.List)):
                        tnames = _target_names(target)
                        vnames = _target_names(value)
                        if len(tnames) > 1 and len(tnames) == len(vnames) and all(isinstance(e, ast.Name) for e in value.elts):
                            if set(tnames) == set(vnames) and tnames != vnames:
                                feats.add("ast:swap-assign")
            self.generic_visit(node)

        def visit_AugAssign(self, node):
            feats.add("ast:aug-assign")
            opname = BIN_OPS.get(type(node.op))
            if opname:
                feats.add("op:" + opname)
            self.generic_visit(node)

        def visit_NamedExpr(self, node):
            feats.add("ast:walrus")
            self.generic_visit(node)

        def visit_Starred(self, node):
            feats.add("ast:starred")
            self.generic_visit(node)

        def visit_JoinedStr(self, node):
            feats.add("ast:fstring")
            for value in node.values:
                if isinstance(value, ast.FormattedValue) and value.format_spec is not None:
                    feats.add("ast:fstring-fmt")
            self.generic_visit(node)

        def visit_Set(self, node):
            feats.add("ast:set-literal")
            self.generic_visit(node)

        def visit_Dict(self, node):
            feats.add("ast:dict-literal")
            self.generic_visit(node)

        def visit_BinOp(self, node):
            name = BIN_OPS.get(type(node.op))
            if name:
                feats.add("op:" + name)
            self.generic_visit(node)

        def visit_UnaryOp(self, node):
            name = UNARY_OPS.get(type(node.op))
            if name:
                feats.add("op:" + name)
            self.generic_visit(node)

        def visit_BoolOp(self, node):
            name = BOOL_OPS.get(type(node.op))
            if name:
                feats.add("op:" + name)
            self.generic_visit(node)

        def visit_Compare(self, node):
            if len(node.ops) > 1:
                feats.add("ast:cmp-chain")
            for op in node.ops:
                name = CMP_OPS.get(type(op))
                if name:
                    feats.add("op:" + name)
            self.generic_visit(node)

        def visit_Subscript(self, node):
            feats.add("ast:subscript")
            sl = node.slice
            if isinstance(sl, ast.Slice):
                feats.add("ast:slice")
                if sl.step is not None:
                    feats.add("ast:slice-step")
                    if _is_negative(sl.step):
                        feats.add("ast:rev-slice")
            elif _is_negative(sl):
                feats.add("ast:neg-index")
            self.generic_visit(node)

    Visitor().visit(tree)

    # Recursion: a function calls itself.
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            for sub in ast.walk(node):
                if isinstance(sub, ast.Call):
                    if isinstance(sub.func, ast.Name) and sub.func.id == node.name:
                        feats.add("ast:recursion")
                        break
    if recursion_runtime:
        feats.add("run:recursive")
        feats.add("ast:recursion")
    for name in runtime_names:
        if name and name not in ("setprofile", "getprofile", "__profile__"):
            feats.add("run:" + name)
    return feats


def _match_rule(rule, feats):
    if not rule:
        return True
    if "all" in rule and not all(f in feats for f in rule["all"]):
        return False
    if "any" in rule and not any(f in feats for f in rule["any"]):
        return False
    if "none" in rule and any(f in feats for f in rule["none"]):
        return False
    if "anyOf" in rule and not any(_match_rule(sub, feats) for sub in rule["anyOf"]):
        return False
    return True


def _same(actual, expected):
    if isinstance(expected, bool):
        return isinstance(actual, bool) and actual == expected
    if isinstance(expected, (int, float)) and not isinstance(expected, bool):
        return isinstance(actual, (int, float)) and not isinstance(actual, bool) and actual == expected
    if isinstance(expected, str):
        return isinstance(actual, str) and actual == expected
    if isinstance(expected, list):
        if not isinstance(actual, (list, tuple)) or len(actual) != len(expected):
            return False
        return all(_same(a, e) for a, e in zip(actual, expected))
    if isinstance(expected, dict):
        if not isinstance(actual, dict) or set(actual.keys()) != set(expected.keys()):
            return False
        return all(_same(actual[k], expected[k]) for k in expected)
    if expected is None:
        return actual is None
    try:
        return actual == expected
    except Exception:
        return False


def _safe_builtins(allowed):
    allowed = set(allowed or [])
    safe = {}
    skip = BLOCKED_NAMES | {
        "__import__", "__loader__", "__spec__", "__package__", "__doc__", "__name__",
        "__builtins__", "__file__", "__cached__", "print",
    }
    for name, value in vars(builtins).items():
        if name in skip:
            continue
        if name.startswith("__") and name != "__build_class__":
            continue
        safe[name] = value

    real_import = builtins.__import__

    def safe_import(name, globals=None, locals=None, fromlist=(), level=0):
        if level:
            raise ImportError("Relative imports are not allowed.")
        if not isinstance(name, str):
            raise ImportError("That import is not allowed.")
        root = name.split(".")[0]
        if root not in allowed:
            raise ImportError("Import not allowed: " + str(name))
        return real_import(name, globals, locals, fromlist, level)

    safe["__import__"] = safe_import
    return safe


def _profile_func(sink):
    def prof(frame, event, arg):
        if event == "c_call":
            name = getattr(arg, "__name__", None)
            if name:
                sink.append(name)
        elif event == "call":
            try:
                sink.append(frame.f_code.co_name)
            except Exception:
                pass
        return None
    return prof


def _eval_niche(payload):
    code = payload.get("code")
    task = payload["task"]
    func = task["func"]
    tests = task.get("tests") or []
    imports = task.get("imports") or []
    debug = bool(payload.get("debug"))

    if not isinstance(code, str) or not code.strip():
        return {"status": "rejected", "message": "Write your function first."}
    if len(code) > MAX_LEN:
        return {
            "status": "rejected",
            "message": "Your code is " + str(len(code)) + " characters. Keep it to " + str(MAX_LEN) + " characters or fewer.",
        }
    try:
        parsed = _check_code(code, task)
    except SyntaxError as exc:
        return {"status": "error", "message": "Python could not read your code on line " + str(exc.lineno or 1) + ": " + (exc.msg or "syntax error") + "."}
    if isinstance(parsed, str):
        return {"status": "rejected", "message": parsed}
    tree = parsed

    # Compile and load the user's code in a restricted namespace.
    namespace = {"__builtins__": _safe_builtins(imports), "__name__": "__niche_byte__"}
    try:
        compiled = compile(tree, "<your code>", "exec")
        exec(compiled, namespace)
    except SyntaxError as exc:
        return {"status": "error", "message": "Python could not read your code on line " + str(exc.lineno or 1) + ": " + (exc.msg or "syntax error") + "."}
    except Exception as exc:
        return {"status": "error", "message": "Your code stopped on load: " + type(exc).__name__ + ": " + str(exc)[:120] + "."}
    fn = namespace.get(func)
    if not callable(fn):
        return {"status": "rejected", "message": "Define a function named " + func + " that returns the answer."}

    runtime_names = []
    self_calls_max = 0
    total = len(tests)
    for index, test in enumerate(tests, 1):
        args = copy.deepcopy(test.get("args") or [])
        expected = test.get("expected")
        name = test.get("name") or ("test " + str(index))
        call = _call_label(func, args)
        sink = []
        out = io.StringIO()
        old_out, old_err = sys.stdout, sys.stderr
        sys.stdout = sys.stderr = out
        self_calls = 0
        recursion_hit = [False]
        base_prof = _profile_func(sink)

        def prof(frame, event, arg):
            nonlocal self_calls
            if event == "call":
                try:
                    if frame.f_code.co_name == func:
                        self_calls += 1
                except Exception:
                    pass
            return base_prof(frame, event, arg)

        failed = None
        result = None
        try:
            sys.setprofile(prof)
            result = fn(*args)
        except BaseException as exc:
            failed = type(exc).__name__ + ": " + str(exc).strip()[:160]
        finally:
            sys.setprofile(None)
            sys.stdout, sys.stderr = old_out, old_err
        runtime_names.extend(sink)
        if self_calls > self_calls_max:
            self_calls_max = self_calls
        printed = out.getvalue()
        if printed:
            return {
                "status": "rejected",
                "message": "Do not use print(). Return the answer with return.",
            }
        if failed:
            return {
                "status": "wrong",
                "test": {"index": index, "total": total, "name": name, "call": call, "error": failed},
                "message": "Test " + str(index) + " of " + str(total) + " (" + name + ") failed. " + call + " raised " + failed + ".",
            }
        if not _same(result, expected):
            return {
                "status": "wrong",
                "test": {
                    "index": index, "total": total, "name": name, "call": call,
                    "expected": _short(expected), "got": _short(result),
                },
                "message": "Test " + str(index) + " of " + str(total) + " (" + name + ") failed. " + call + " returned " + _short(result) + ", but the expected answer is " + _short(expected) + ".",
            }

    feats = _features(tree, func, runtime_names, self_calls_max > 1)
    approaches = task.get("approaches") or []
    other = task.get("other") or {"id": "other", "label": "Other working approach", "weight": 2}
    picked = None
    for approach in approaches:
        if _match_rule(approach.get("match") or {}, feats):
            picked = approach
            break
    is_other = picked is None
    if is_other:
        picked = other
    weight = int(picked.get("weight", 2))
    weight = max(1, min(99, weight))
    score = int(round((100 - weight) * 10))
    out = {
        "status": "correct",
        "approach": {
            "id": picked.get("id", "other") if not is_other else other.get("id", "other"),
            "label": picked.get("label", "Other working approach"),
            "weight": weight,
            "share": weight,
            "rarityPct": 100 - weight,
            "score": score,
            "isOther": is_other,
        },
        "values": [other.get("weight", 2)],
    }
    if debug:
        out["features"] = sorted(feats)
    return out


_DAILY_RESULT = ""
if "__daily_payload__" in globals():
    _DAILY_RESULT = json.dumps(_eval_niche(json.loads(globals()["__daily_payload__"])))
`;
