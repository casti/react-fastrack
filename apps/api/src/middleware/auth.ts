import type { Request, Response, NextFunction } from "express";

function getAuthToken(): string {
  return process.env.AUTH_TOKEN ?? "dev-token-123";
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const token = authHeader.slice("Bearer ".length).trim();

  if (token !== getAuthToken()) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  next();
}
