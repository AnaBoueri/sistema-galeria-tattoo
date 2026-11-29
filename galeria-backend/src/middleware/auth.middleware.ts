import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwtPayload";

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).json({
            error: "Token não informado."
        });
        return;
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2) {
        res.status(401).json({
            error: "Token formatado incorretamente."
        });
        return;
    }

    const [scheme, token] = parts;

    if (scheme !== "Bearer") {
        res.status(401).json({
            error: "Token formatado incorretamente."
        });
        return;
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        res.status(500).json({
            error: "JWT_SECRET não configurado."
        });
        return;
    }

    try {

        const decoded = jwt.verify(
            token,
            secret
        ) as JwtPayload;

        req.user = decoded;

        next();

    } catch {

        res.status(401).json({
            error: "Token inválido."
        });
    }
};