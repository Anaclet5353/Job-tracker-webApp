"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = exports.isAuthed = exports.logout = exports.saveSession = void 0;
const TOKEN_KEY = "token";
const USER_KEY = "user";
function saveSession(user) {
    localStorage.setItem(TOKEN_KEY, cryptoRandom());
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}
exports.saveSession = saveSession;
function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}
exports.logout = logout;
function isAuthed() {
    return !!localStorage.getItem(TOKEN_KEY) && !!localStorage.getItem(USER_KEY);
}
exports.isAuthed = isAuthed;
function getUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
}
exports.getUser = getUser;
function cryptoRandom() {
    try {
        const arr = new Uint32Array(4);
        crypto.getRandomValues(arr);
        return Array.from(arr).map(n => n.toString(16)).join("-");
    }
    catch {
        return Math.random().toString(36).slice(2);
    }
}
