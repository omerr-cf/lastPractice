import type { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import type { AuthRequest, JwtPayload } from "../types";
import { secretKey } from "../utils";

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const headers = req.headers.authorization;

  if (!headers || !headers.startsWith("Bearer")) {
    return res.status(401).json({ error: "invalid credentials" });
  }

  const token = headers.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "invalid token" });
  }

  try {
    const decodeUser = jwt.verify(token, secretKey) as JwtPayload;
    req.user = { id: decodeUser.id };
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized invalid credentials" });
  }
};
