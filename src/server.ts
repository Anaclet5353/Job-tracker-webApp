import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory storage
let users: { id: number; username: string; password: string }[] = [];

// ===== Users =====

// Register new user
app.post("/users", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const exists = users.find(u => u.username === username);
  if (exists) return res.status(409).json({ error: "User already exists" });

  const newUser = { id: users.length + 1, username, password };
  users.push(newUser);

  res.json(newUser);
});

// Get users (for login)
app.get("/users", (req, res) => {
  const { username, password } = req.query;
  const matched = users.filter(
    u => u.username === username && u.password === password
  );
  res.json(matched);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
