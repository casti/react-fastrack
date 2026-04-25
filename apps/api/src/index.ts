import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRouter from "./routes/auth";
import usersRouter from "./routes/users";
import todosRouter from "./routes/todos";
import { requireAuth } from "./middleware/auth";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envFileName = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";
const envFilePath = path.resolve(__dirname, "..", envFileName);

dotenv.config({ path: envFilePath });

const app = express();
const port = Number(process.env.PORT ?? 4000);
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

app.use(
  cors({
    origin: corsOrigin
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "api", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRouter);
app.use("/api/users", requireAuth, usersRouter);
app.use("/api/todos", requireAuth, todosRouter);

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
