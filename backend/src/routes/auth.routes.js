import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { username, password, role } = req.body;

    const hash = await bcrypt.hash(password, 10);
    await User.create(username, hash, role || "user");

    res.status(201).json({ msg: "Usuario creado" });
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;

        const user = await User.findByUsername(username);
        if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ msg: "Contraseña incorrecta" });

        const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({ token });
    });

export default router;
