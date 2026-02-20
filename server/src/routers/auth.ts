import bcrypt from "bcrypt";
import { randomUUID } from "crypto";
import type { Request, Response } from "express";
import { Router } from "express";
import type { LoginRequest, SignupRequest } from "../../../shared/types";
import { users } from "../constans";
import { authMiddleware } from "../Middlewares/authMiddleware";
import { AuthRequest, DbUser } from "../types";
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

router.use("/login", async (req: Request<LoginRequest>, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }

  try {
    const exsitinUser = users.find((u) => u.email === email);
    const validPassword = exsitinUser ? await bcrypt.hash(password, 10) : false;

    if (!validPassword || !exsitinUser) {
      return res
        .status(401)
        .json({ error: "Unauthorized invalid credentials" });
    }

    const token = generateToken(exsitinUser);
    return res
      .status(201)
      .json({ token, newUser: mapTopublicUser(exsitinUser) });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.use("/user", authMiddleware, async (req: AuthRequest, res: Response) => {
  const decodedUser = req.user;

  if (!decodedUser) {
    return res.status(400).json({ error: "Unverified user" });
  }

  const userId = decodedUser.id;
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(400).json({ error: "User not found" });
  }

  return res.status(200).json(mapTopublicUser(user));
});

export default router;
