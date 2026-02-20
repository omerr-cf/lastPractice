import jwt from "jsonwebtoken";
import { PublicUser } from "../../shared/types";
import { DbUser, JwtPayload } from "./types";

export const secretKey =
  process.env.JWT_SECRET || "infewirnribounweijcbsdkjcnakjsnjnijcnds";

export const generateToken = (user: DbUser) => {
  const payload: JwtPayload = { id: user.id };
  const token = jwt.sign(payload, secretKey, {
    expiresIn: "15m",
  });
  return token;
};

export const mapTopublicUser = (user: DbUser): PublicUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
});
