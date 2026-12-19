// Pyodide worker: loads Python once, then runs the learner's code in a fresh stdout buffer.
// Niche Byte uses a light boot (no numpy, pandas or matplotlib) and its own checker message.

const CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

let pyodide = null;
let booting = null;
let fullBooting = null;
let saidReady = false;

function sendReady() {
  if (saidReady) return;
  saidReady = true;
  self.postMessage({ type: "ready" });
}

// After Python is loaded, the worker loses every way out: no network, no
// new workers, no way to load more script. Learner code runs in here only.
const DOOR_NAMES = ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts", "Worker", "SharedWorker", "navigator"];
const savedDoors = {};
for (const name of DOOR_NAMES) {
  try {
    savedDoors[name] = self[name];
  } catch (err) {
    savedDoors[name] = undefined;
  }
}
let lockedDown = false;

function lockDown() {
  if (lockedDown) return;
  lockedDown = true;
  for (const name of DOOR_NAMES) {
    try {
      delete self[name];
    } catch (err) {
      /* not deletable; try to blank it */
    }
    try {
      self[name] = undefined;
    } catch (err) {
      /* locked down already */
    }
  }
}

// Only the worker's own boot code calls this, to fetch Pyodide packages.
function unlockDoors() {
  if (!lockedDown) return;
  for (const name of DOOR_NAMES) {
    try {
      self[name] = savedDoors[name];
    } catch (err) {
      /* nothing we can do */
    }
  }
  lockedDown = false;
}

async function bootBase() {
  if (pyodide) return pyodide;
  if (!booting) {
    booting = (async () => {
      importScripts(CDN + "pyodide.js");
      pyodide = await loadPyodide({ indexURL: CDN });
      return pyodide;
    })();
  }
  return booting;
}

async function boot() {
  await bootBase();
  if (!fullBooting) {
    fullBooting = (async () => {
      unlockDoors();
      try {
        await pyodide.loadPackage("numpy");
      } catch (err) {
        /* the rest of python still works if numpy cannot load */
      }
      try {
        await pyodide.loadPackage("pandas");
      } catch (err) {
        /* the rest of python still works if pandas cannot load */
      }
      try {
        await pyodide.loadPackage("matplotlib");
        // A chart in this app is saved to a file, so drawing uses the Agg backend.
        pyodide.runPython('import matplotlib\nmatplotlib.use("Agg")');
      } catch (err) {
        /* the rest of python still works if matplotlib cannot load */
      }
      lockDown();
      return pyodide;
    })();
  }
  await fullBooting;
  return pyodide;
}

const WRAPPER = `
import sys, io, traceback, builtins, os, importlib
# Drop the modules the learner wrote in an earlier run, so a fresh module file
# is imported fresh. Installed and standard modules stay in place.
_bytelette_root = os.getcwd()
for _bytelette_name, _bytelette_mod in list(sys.modules.items()):
    _bytelette_file = getattr(_bytelette_mod, "__file__", "") or ""
    if _bytelette_file.startswith(_bytelette_root):
        del sys.modules[_bytelette_name]
importlib.invalidate_caches()
# There is no keyboard in the browser worker, so input() gives one fixed answer.
builtins.input = lambda prompt="": "Kip"
_bytelette_buf = io.StringIO()
_bytelette_old = sys.stdout
sys.stdout = _bytelette_buf
__bytelette_err__ = ""
try:
    exec(compile(__bytelette_code__, "<your code>", "exec"), {"__name__": "__main__"})
except BaseException:
    __bytelette_err__ = traceback.format_exc()
finally:
    sys.stdout = _bytelette_old
__bytelette_out__ = _bytelette_buf.getvalue()
`;

function formatError(raw) {
  const text = String(raw || "").trim();
  if (!text) return "";
  const lines = text.split("\n");
  const last = (lines[lines.length - 1] || "Python stopped.").trim();
  const where = text.match(/File "<your code>", line (\d+)/);
  return where ? `Line ${where[1]}: ${last}` : last;
}

// Hidden logic checks (build 203): run the same code again with other input
// values and capture what it prints (and what a checked call returns).
// Learner code is never sent out of the worker; this only runs Python.
const LOGIC_RUNNER = `
import ast as _b203_ast, copy as _b203_copy, io as _b203_io, json as _b203_json, sys as _b203_sys, builtins as _b203_builtins
_b203_builtins.input = lambda prompt="": "Kip"

def _b203_literal(value):
    return _b203_ast.parse(repr(value), mode="eval").body

class _b203_Set(_b203_ast.NodeTransformer):
    def __init__(self, values):
        self.values = values
    def _skip(self, node):
        return node
    def visit_FunctionDef(self, node):
        return node
    def visit_AsyncFunctionDef(self, node):
        return node
    def visit_ClassDef(self, node):
        return node
    def visit_Lambda(self, node):
        return node
    def _swap(self, target, value):
        if isinstance(target, _b203_ast.Name) and target.id in self.values and value is not None:
            lit = _b203_literal(self.values[target.id])
            # Keep a wrapper such as np.array([...]) or set([...]) and swap
            # only the data inside it, so methods on the value still work.
            if isinstance(value, _b203_ast.Call) and isinstance(lit, (_b203_ast.List, _b203_ast.Tuple)):
                for arg in value.args:
                    if isinstance(arg, (_b203_ast.List, _b203_ast.Tuple)):
                        arg.elts = lit.elts
                        return value, True
            return lit, True
        if isinstance(target, (_b203_ast.Tuple, _b203_ast.List)) and isinstance(value, (_b203_ast.Tuple, _b203_ast.List)):
            if len(target.elts) == len(value.elts):
                changed = False
                for i, elt in enumerate(target.elts):
                    if isinstance(elt, _b203_ast.Name) and elt.id in self.values:
                        value.elts[i] = _b203_literal(self.values[elt.id])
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

def _b203_text(err):
    raw = str(err or "").strip()
    if not raw:
        return ""
    lines = raw.split("\\n")
    last = (lines[-1] if lines else "Python stopped.").strip()
    where = __import__("re").search(r'File "<your code>", line (\\d+)', raw)
    return ("Line " + where.group(1) + ": " + last) if where else last

def _b203_one(code, case):
    values = case.get("set") or {}
    call = case.get("call") or ""
    try:
        tree = _b203_ast.parse(code)
    except SyntaxError as exc:
        return {"error": "Python could not read this code."}
    tree = _b203_Set(values).visit(_b203_copy.deepcopy(tree))
    _b203_ast.fix_missing_locations(tree)
    buf = _b203_io.StringIO()
    old = _b203_sys.stdout
    namespace = {"__name__": "__main__"}
    error = ""
    out = ""
    call_out = None
    try:
        _b203_sys.stdout = buf
        exec(compile(tree, "<your code>", "exec"), namespace)
    except BaseException:
        error = _b203_text(__import__("traceback").format_exc())
    finally:
        _b203_sys.stdout = old
    out = buf.getvalue()
    if not error and call:
        buf2 = _b203_io.StringIO()
        value = None
        try:
            _b203_sys.stdout = buf2
            try:
                code_obj = compile(call, "<check>", "eval")
            except SyntaxError:
                # More than one line (statements). Run them and read the output.
                exec(compile(call, "<check>", "exec"), namespace)
            else:
                value = eval(code_obj, namespace)
        except BaseException:
            error = _b203_text(__import__("traceback").format_exc())
        finally:
            _b203_sys.stdout = old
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

try:
    _b203_code = globals().get("__bytelette_logic_code__", "")
    _b203_cases = _b203_json.loads(globals().get("__bytelette_logic_cases__", "[]"))
    __bytelette_logic_out__ = _b203_json.dumps([_b203_one(_b203_code, c) for c in _b203_cases])
except BaseException:
    __bytelette_logic_out__ = "[]"
`;

function execute(code, logic) {
  let output = "";
  let error = "";
  try {
    pyodide.globals.set("__bytelette_code__", code);
    pyodide.runPython(WRAPPER);
    output = String(pyodide.globals.get("__bytelette_out__") ?? "");
    error = formatError(pyodide.globals.get("__bytelette_err__"));
  } catch (err) {
    return { output: "", error: "Python could not run this code. Try again." };
  }
  let logicOut = null;
  if (Array.isArray(logic) && logic.length && !error) {
    try {
      pyodide.globals.set("__bytelette_logic_code__", code);
      pyodide.globals.set("__bytelette_logic_cases__", JSON.stringify(logic));
      pyodide.runPython(LOGIC_RUNNER);
      logicOut = JSON.parse(String(pyodide.globals.get("__bytelette_logic_out__") ?? "[]"));
    } catch (err) {
      logicOut = null;
    }
  }
  return { output, error, logic: logicOut };
}

async function runDaily(payload, engine) {
  try {
    await bootBase();
    lockDown();
  } catch (err) {
    return JSON.stringify({
      status: "error",
      message: "Python could not load yet. Check your internet connection and try again."
    });
  }
  try {
    pyodide.globals.set("__daily_payload__", JSON.stringify(payload));
    pyodide.runPython(engine);
    const raw = pyodide.globals.get("_DAILY_RESULT");
    return String(raw || "");
  } catch (err) {
    return JSON.stringify({
      status: "error",
      message: "Python could not run this code. Try again."
    });
  }
}

self.onmessage = async (event) => {
  const msg = event.data;

  if (msg.type === "preload") {
    try {
      await boot();
      sendReady();
    } catch (err) {
      self.postMessage({
        type: "load-error",
        message: (err && err.message) || "Python could not load."
      });
    }
    return;
  }

  if (msg.type === "run") {
    try {
      await boot();
      sendReady();
    } catch (err) {
      self.postMessage({
        type: "result",
        id: msg.id,
        output: "",
        error: "Python is not ready yet. Check your internet connection and try again."
      });
      return;
    }
    const result = execute(msg.code, msg.logic);
    self.postMessage({ type: "result", id: msg.id, output: result.output, error: result.error, logic: result.logic || null });
    return;
  }

  if (msg.type === "daily") {
    const result = await runDaily(msg.payload, msg.engine);
    self.postMessage({ type: "daily-result", id: msg.id, result });
  }
};
