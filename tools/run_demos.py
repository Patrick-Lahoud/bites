#!/usr/bin/env python3
"""Run a JSON list of lesson demos in one warm Python process.

Reads [{"key": "...", "code": "..."}] from stdin. Writes
[{"key": "...", "output": "...", "error": "..."}] to stdout.

Each demo runs in its own fresh temporary folder with a fresh namespace,
so files from one snippet never leak into the next. Imports stay warm, which
makes checking thousands of demos practical.
"""
import io
import importlib
import json
import os
import shutil
import signal
import sys
import tempfile

JOBS = json.load(sys.stdin)
RESULTS = []

# Keep stdout clean for the JSON result.
REAL_STDOUT = sys.stdout
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()


class DemoTimeout(Exception):
    pass


def on_alarm(signum, frame):
    raise DemoTimeout()


signal.signal(signal.SIGALRM, on_alarm)

for job in JOBS:
    code = job["code"]
    tmp = tempfile.mkdtemp(prefix="bt-demo-")
    old_cwd = os.getcwd()
    buf = io.StringIO()
    old_out = sys.stdout
    old_path = list(sys.path)
    error = ""
    error_line = None
    try:
        os.chdir(tmp)
        sys.path.insert(0, tmp)
        sys.stdout = buf
        sys.argv = ["demo.py"]
        signal.setitimer(signal.ITIMER_REAL, 10.0)
        scope = {"__name__": "__main__", "__file__": os.path.join(tmp, "demo.py")}
        exec(compile(code, "<demo>", "exec"), scope)
    except DemoTimeout:
        error = "timeout"
    except BaseException as exc:  # noqa: BLE001 - keep checking other demos
        import traceback as _tb
        frames = _tb.extract_tb(exc.__traceback__)
        error_line = frames[-1].lineno if frames else None
        error = (type(exc).__name__ + ": " + str(exc)).replace("\n", " ")[:300]
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)
        sys.stdout = old_out
        sys.path[:] = old_path
        try:
            os.chdir(old_cwd)
        except OSError:
            pass
        # Drop modules written by this demo, as the browser worker does.
        for name, mod in list(sys.modules.items()):
            filename = getattr(mod, "__file__", "") or ""
            if filename.startswith(tmp):
                sys.modules.pop(name, None)
        importlib.invalidate_caches()
        try:
            plt = sys.modules.get("matplotlib.pyplot")
            if plt is not None:
                plt.close("all")
        except Exception:
            pass
        shutil.rmtree(tmp, ignore_errors=True)
    RESULTS.append({"key": job["key"], "output": buf.getvalue(), "error": error, "line": error_line})

sys.stdout = REAL_STDOUT
json.dump(RESULTS, sys.stdout)
