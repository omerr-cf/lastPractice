import type { Request } from "express";

export interface DbUser {
  id: string;
  email: string;
  name: string;
  password: string;
}

export interface JwtPayload {
  id: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}
