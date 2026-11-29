import pool  from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { LoginDTO } from "../dto/auth/login.dto";
import { User } from "../models/user.model";
import { LoginResponseDTO } from "../dto/auth/loginResponse.dto";
import { UnauthorizedError } from "../errors/unauthorizedError";

export const login = async (
    data: LoginDTO
): Promise<LoginResponseDTO> =>  {

    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [data.email]
    );

    if (result.rows.length === 0) {
        throw new Error("Usuário não encontrado");
    }

    const user: User = result.rows[0];

    const passwordMatch = await bcrypt.compare(
        data.password, 
        user.password
    );

    if (!passwordMatch) {
        throw new UnauthorizedError("Senha inválida");
    }

    // gerar token
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
        },
        process.env.JWT_SECRET as string,
        {
            expiresIn: "1d",
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
    };
    
};
