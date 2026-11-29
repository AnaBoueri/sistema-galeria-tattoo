import { Router, Request, Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get(
    "/",
    authMiddleware,
    (req, res) => {
        console.log(req.user);

        res.json({
            message: "Clientes"
        });
    }
);

export default router;