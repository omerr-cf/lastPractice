import bcrypt from "bcrypt";
import { randomUUID } from "crypto";
import type { Request, Response } from "express";
import { Router } from "express";
import type { SignupRequest } from "../../../shared/types";
import { users } from "../constans";
import { DbUser } from "../types";
import { generateToken, mapTopublicUser } from "../utils";

const router = Router();

router.use("/signup", async (req: Request<SignupRequest>, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ error: "User already exists" });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: DbUser = {
      id: randomUUID(),
      name,
      email,
      password: hashedPassword,
    };

    users.push(newUser);

    const token = generateToken(newUser);
    return res.status(201).json({ token, newUser: mapTopublicUser(newUser) });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.use("/login", async (req, res) => {});

router.use("/user", async (req, res) => {});

export default router;
