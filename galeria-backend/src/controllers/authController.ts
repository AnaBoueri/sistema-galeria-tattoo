import { Request, Response } from "express";

import { LoginDTO } from "../dto/auth/login.dto";
import * as authService from "../services/auth.service";
import { UnauthorizedError } from "../errors/unauthorizedError";

export const login = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {

        const data: LoginDTO = req.body;

        const result = await authService.login(data);

        return res.status(200).json(result);

    } catch (error) {


        if (error instanceof UnauthorizedError) {
            return res.status(401).json({
                error: error.message,
            })
        }

        return res.status(500).json({
            error: "Erro interno do servidor"
        });

    }
};