import { Router } from "express";

const router = Router();

function getAuthConfig() {
  return {
    authToken: process.env.AUTH_TOKEN ?? "dev-token-123",
    demoEmail: process.env.DEMO_USER_EMAIL ?? "student@example.com",
    demoPassword: process.env.DEMO_USER_PASSWORD ?? "react123"
  };
}

router.post("/login", (req, res) => {
  const { authToken, demoEmail, demoPassword } = getAuthConfig();
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required" });
    return;
  }

  if (email !== demoEmail || password !== demoPassword) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  res.json({
    token: authToken,
    user: {
      email: demoEmail,
      name: "React Student"
    }
  });
});

export default router;
