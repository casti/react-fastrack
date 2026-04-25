import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "api",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/users", (_req, res) => {
  res.json([
    { id: 1, name: "Ada Lovelace", role: "Engineer" },
    { id: 2, name: "Grace Hopper", role: "Scientist" }
  ]);
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
