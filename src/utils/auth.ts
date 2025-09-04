import { User } from "../types";

const TOKEN_KEY = "token";
const USER_KEY = "user";

export function saveSession(user: User) {
  localStorage.setItem(TOKEN_KEY, cryptoRandom());
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthed(): boolean {
  return !!localStorage.getItem(TOKEN_KEY) && !!localStorage.getItem(USER_KEY);
}

export function getUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

function cryptoRandom() {
  try {
    const arr = new Uint32Array(4);
    crypto.getRandomValues(arr);
    return Array.from(arr).map(n => n.toString(16)).join("-");
  } catch {
    return Math.random().toString(36).slice(2);
  }
}
