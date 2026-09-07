import { NextFunction, Request, Response } from "express";
import { verifyJWT } from "../utils/crypto";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretportfoliobranddeveloperkey123!";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: "ADMIN" | "CUSTOMER";
  };
}

export const authenticate = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  let token = "";

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.headers.cookie) {
    // Basic parser for HTTP-only cookies
    const cookies = req.headers.cookie.split(";").reduce((acc: any, cookie) => {
      const parts = cookie.split("=");
      acc[parts[0].trim()] = (parts[1] || "").trim();
      return acc;
    }, {});
    token = cookies.token || "";
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Authentication required" });
    return;
  }

  const decoded = verifyJWT(token, JWT_SECRET);
  if (!decoded) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
    return;
  }

  req.user = decoded;
  next();
};

export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== "ADMIN") {
    res.status(403).json({ success: false, message: "Forbidden: Admin access required" });
    return;
  }
  next();
};

export const optionalAuthenticate = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  let token = "";

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.headers.cookie) {
    const cookies = req.headers.cookie.split(";").reduce((acc: any, cookie) => {
      const parts = cookie.split("=");
      acc[parts[0].trim()] = (parts[1] || "").trim();
      return acc;
    }, {});
    token = cookies.token || "";
  }

  if (token) {
    const decoded = verifyJWT(token, JWT_SECRET);
    if (decoded) req.user = decoded;
  }
  next();
};
