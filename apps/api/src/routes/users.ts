import { Router } from "express";
import { todos } from "../data/todos";
import { users } from "../data/users";

const router = Router();

router.get("/", (req, res) => {
  const active = req.query.active;

  if (active === undefined) {
    res.json(users);
    return;
  }

  const wantActive = String(active).toLowerCase() === "true";
  const filtered = users.filter((user) => user.active === wantActive);
  res.json(filtered);
});

router.get("/:id", (req, res) => {
  const userId = Number.parseInt(req.params.id, 10);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(user);
});

router.get("/:id/todos", (req, res) => {
  const userId = Number.parseInt(req.params.id, 10);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  const userTodos = todos
    .filter((todo) => todo.userId === userId)
    .map((todo) => ({
      ...todo,
      status: todo.completed ? "completed" : "pending"
    }));

  res.json({
    user: {
      id: user.id,
      name: user.name,
      role: user.role
    },
    todos: userTodos
  });
});

export default router;
