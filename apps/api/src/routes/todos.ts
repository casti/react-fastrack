import { Router } from "express";
import { todos } from "../data/todos";
import { users } from "../data/users";

const router = Router();

const enrichTodo = (todo: (typeof todos)[number]) => {
  const user = users.find((u) => u.id === todo.userId);
  return {
    ...todo,
    status: todo.completed ? "completed" : "pending",
    assignee: user ? { id: user.id, name: user.name, avatar: user.avatar } : null
  };
};

router.get("/", (req, res) => {
  const completed = req.query.completed;
  const priority = req.query.priority;
  const userId = req.query.userId;

  const filtered = todos.filter((todo) => {
    const byCompleted =
      completed === undefined
        ? true
        : todo.completed === (String(completed).toLowerCase() === "true");
    const byPriority =
      priority === undefined
        ? true
        : todo.priority === String(priority).toLowerCase();
    const byUserId =
      userId === undefined ? true : todo.userId === Number.parseInt(String(userId), 10);

    return byCompleted && byPriority && byUserId;
  });

  const enriched = filtered.map((todo) => {
    const user = users.find((u) => u.id === todo.userId);
    return {
      ...todo,
      status: todo.completed ? "completed" : "pending",
      assignee: user ? { id: user.id, name: user.name, avatar: user.avatar } : null
    };
  });

  res.json(enriched);
});

router.get("/:id", (req, res) => {
  const todoId = Number.parseInt(req.params.id, 10);
  const todo = todos.find((item) => item.id === todoId);

  if (!todo) {
    res.status(404).json({ message: "Todo not found" });
    return;
  }

  res.json(enrichTodo(todo));
});

router.post("/", (req, res) => {
  const { userId, title, priority, dueDate } = req.body as {
    userId?: number;
    title?: string;
    priority?: "low" | "medium" | "high";
    dueDate?: string;
  };

  if (!userId || !title || !priority) {
    res.status(400).json({ message: "userId, title and priority are required" });
    return;
  }

  const userExists = users.some((user) => user.id === userId);

  if (!userExists) {
    res.status(400).json({ message: "Invalid userId" });
    return;
  }

  const nextId =
    todos.length === 0 ? 1 : todos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0) + 1;
  const newTodo = {
    id: nextId,
    userId,
    title,
    completed: false,
    priority,
    dueDate: dueDate ?? "2026-05-15"
  };

  todos.push(newTodo);
  res.status(201).json(enrichTodo(newTodo));
});

router.patch("/:id/toggle", (req, res) => {
  const todoId = Number.parseInt(req.params.id, 10);
  const todo = todos.find((item) => item.id === todoId);

  if (!todo) {
    res.status(404).json({ message: "Todo not found" });
    return;
  }

  todo.completed = !todo.completed;
  res.json(enrichTodo(todo));
});

export default router;
