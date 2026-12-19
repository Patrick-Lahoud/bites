// Tiny session reader shared by boot and the full auth module.
// It reads the saved account on this device and never touches the network.

export const SESSION_STORAGE_KEY = "bytelette.session.v1";

export function readSession() {
  try {
    const raw = JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object" || !raw.user_id) return null;
    return raw;
  } catch {
    return null;
  }
}

export function sessionUser() {
  const s = readSession();
  if (!s) return null;
  return { id: s.user_id, email: s.email || "", name: s.name || "" };
}

export function currentAccount() {
  const s = readSession();
  if (!s) return null;
  return { name: s.name || "", email: s.email || "" };
}

export function isSignedIn() {
  return !!readSession();
}

export function announceSession() {
  try {
    window.dispatchEvent(new CustomEvent("bytelette:session"));
  } catch {
    /* no window in a test runner */
  }
}
