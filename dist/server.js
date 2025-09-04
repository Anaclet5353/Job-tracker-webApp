"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const PORT = 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// In-memory storage
let users = [];
// ===== Users =====
// Register new user
app.post("/users", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }
    const exists = users.find(u => u.username === username);
    if (exists)
        return res.status(409).json({ error: "User already exists" });
    const newUser = { id: users.length + 1, username, password };
    users.push(newUser);
    res.json(newUser);
});
// Get users (for login)
app.get("/users", (req, res) => {
    const { username, password } = req.query;
    const matched = users.filter(u => u.username === username && u.password === password);
    res.json(matched);
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
