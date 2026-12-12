import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

interface AuthUser {
  id: string;

  username: string;

  role: "admin" | "customer";
}

export function authenticateUser(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const authHeader = request.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    response.status(401).send({ message: "Authentication required" });

    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET!) as AuthUser;

    response.locals.user = user;
  } catch {
    response.status(401).send({ message: "Invalid or expired token" });

    return;
  }

  next();
}

export function requireAdmin(
  _request: Request,
  response: Response,
  next: NextFunction,
) {
  if (response.locals.user?.role !== "admin") {
    response.status(403).send({ message: "Administrator access required" });

    return;
  }

  next();
}
