import express, { Request, Response } from "express";
import cors from "cors";

import clientRoutes from "./routes/clientRoutes";
import authRoutes from "./routes/authRoutes";

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/clients", clientRoutes);
app.use("/auth", authRoutes);

// rota de teste
app.get("/", (req: Request, res: Response) => {
    res.json({ message: "Galeria Tattoo Manager API is alive!" });
});

export default app;