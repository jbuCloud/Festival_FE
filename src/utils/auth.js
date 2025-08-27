// src/utils/auth.js
const KEY = "jb_auth_user";

export function isAuthed() {
  try { return !!JSON.parse(localStorage.getItem(KEY)); } catch { return false; }
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}
export function login({ email, nickname, major }) {
  const id = `u_${Date.now()}`;
  const user = { id, email, nickname: nickname || "익명", major: major || "" };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}
export function logout() {
  localStorage.removeItem(KEY);
}