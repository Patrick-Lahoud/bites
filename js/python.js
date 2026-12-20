// Runs Python in a Web Worker through Pyodide, so a slow loop can be stopped.

const CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const RUN_TIMEOUT = 10000;
const DAILY_TIMEOUT = 30000;

let worker = null;
let ready = false;
let readyPromise = null;
let resolveReady = null;
let rejectReady = null;
let preloadSent = false;
let msgId = 0;
const pending = new Map();

function resetWorker() {
  if (worker) worker.terminate();
  worker = null;
  ready = false;
  readyPromise = null;
  resolveReady = null;
  rejectReady = null;
  preloadSent = false;
  for (const { resolve } of pending.values()) {
    resolve({ output: "", timeout: true, daily: "" });
  }
  pending.clear();
}

function ensureWorker(autoPreload) {
  if (worker) {
    if (autoPreload && !preloadSent) {
      preloadSent = true;
      worker.postMessage({ type: "preload" });
    }
    return;
  }

  worker = new Worker(new URL("./python-worker.js?v=206", import.meta.url));

  worker.onmessage = (event) => {
    const msg = event.data;
    if (msg.type === "ready") {
      ready = true;
      if (resolveReady) resolveReady();
      resolveReady = null;
      rejectReady = null;
    } else if (msg.type === "load-error") {
      const err = new Error(msg.message || "Python could not load.");
      if (rejectReady) rejectReady(err);
      resolveReady = null;
      rejectReady = null;
      for (const { resolve } of pending.values()) {
        resolve({
          output: "",
          error: "",
          daily: JSON.stringify({ status: "error", message: "Python could not load yet. Check your internet connection and try again." })
        });
      }
      pending.clear();
      worker = null;
      ready = false;
      readyPromise = null;
      preloadSent = false;
    } else if (msg.type === "result") {
      const job = pending.get(msg.id);
      if (job) {
        pending.delete(msg.id);
        job.resolve({ output: msg.output || "", error: msg.error || "", logic: msg.logic || null });
      }
    } else if (msg.type === "daily-result") {
      const job = pending.get(msg.id);
      if (job) {
        pending.delete(msg.id);
        job.resolve({ daily: msg.result || "" });
      }
    }
  };

  worker.onerror = () => {
    if (rejectReady) rejectReady(new Error("The Python worker stopped."));
    resolveReady = null;
    rejectReady = null;
    for (const { resolve } of pending.values()) {
      resolve({
        output: "",
        error: "Python stopped. Try again.",
        daily: JSON.stringify({ status: "error", message: "Python stopped. Try again." })
      });
    }
    pending.clear();
    worker = null;
    ready = false;
    readyPromise = null;
    preloadSent = false;
  };

  if (autoPreload) {
    preloadSent = true;
    worker.postMessage({ type: "preload" });
  }
}

export function isPythonReady() {
  return ready;
}

export function preload() {
  ensureWorker(true);
  if (ready) return Promise.resolve();
  if (!readyPromise) {
    readyPromise = new Promise((resolve, reject) => {
      resolveReady = resolve;
      rejectReady = reject;
    });
    // Avoid an unhandled rejection when a caller only wants to start loading.
    readyPromise.catch(() => {});
  }
  return readyPromise;
}

export async function runPython(code, logic = null) {
  try {
    await preload();
  } catch (err) {
    return { output: "", error: "", loadError: err.message || "Python could not load." };
  }

  return new Promise((resolve) => {
    const id = ++msgId;
    const timer = setTimeout(() => {
      pending.delete(id);
      resetWorker();
      resolve({
        output: "",
        error: "",
        timeout: true
      });
    }, RUN_TIMEOUT);

    pending.set(id, {
      resolve: (result) => {
        clearTimeout(timer);
        resolve(result);
      }
    });

    // Only the fields the worker needs go over the wire: what to swap in, or
    // which call to make after the code has run.
    const checks = Array.isArray(logic)
      ? logic.map((c) => ({
          set: c && c.set && typeof c.set === "object" ? c.set : null,
          call: c && typeof c.call === "string" && c.call ? c.call : ""
        }))
      : null;
    worker.postMessage({ type: "run", id, code, logic: checks });
  });
}

// Run the Niche Byte checker. The worker only loads plain Python (no heavy
// packages), so the game starts faster than a lesson.
export async function runNicheByte(payload, engine) {
  ensureWorker(false);
  if (!worker) {
    return { status: "error", message: "Python could not start. Try again." };
  }
  return new Promise((resolve) => {
    const id = ++msgId;
    const timer = setTimeout(() => {
      pending.delete(id);
      resetWorker();
      resolve({ status: "error", message: "Your code took too long. Check for an endless loop and try again." });
    }, DAILY_TIMEOUT);

    pending.set(id, {
      resolve: (raw) => {
        clearTimeout(timer);
        if (raw && raw.timeout) {
          resolve({ status: "error", message: "Your code took too long. Check for an endless loop and try again." });
          return;
        }
        try {
          const parsed = JSON.parse((raw && raw.daily) || "{}");
          resolve(parsed);
        } catch (err) {
          resolve({ status: "error", message: "Python could not read the result. Try again." });
        }
      }
    });

    worker.postMessage({ type: "daily", id, payload, engine });
  });
}
