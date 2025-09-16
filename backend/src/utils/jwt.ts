import jwt, { Secret, SignOptions } from "jsonwebtoken";

const JWT_SECRET: Secret = (process.env.JWT_SECRET as string) || "secret";
// Narrow it to SignOptions["expiresIn"]
const JWT_EXPIRY: SignOptions["expiresIn"] = (process.env.JWT_EXPIRY as SignOptions["expiresIn"]) || "1h";

export const generateJWT = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
};
