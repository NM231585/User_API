import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const authController = {

async register(req, res) {
    try {
        const { username, password, role } = req.body;

    if (!username || !password) {
        return res.status(400).json({ msg: "Username y password son obligatorios" });
    }

    const existingUser = await User.findByUsername(username);
    if (existingUser) {
        return res.status(409).json({ msg: "El usuario ya existe" });
    }


    // Encriptar contraseña
    const hash = await bcrypt.hash(password, 10);

    await User.create(username, hash, role || "user");

    return res.status(201).json({ msg: "Usuario creado exitosamente" });

    } catch (error) {
        console.error("Error en register:", error);
        return res.status(500).json({ msg: "Error interno en el servidor" });
    }
},


async login(req, res) {
    try {
        const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ msg: "Username y password son obligatorios" });
    }

      // Buscar usuario
        const user = await User.findByUsername(username);
        if (!user) {
        return res.status(404).json({ msg: "Usuario no encontrado" });
    }

      // Comparar contraseña
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
        return res.status(401).json({ msg: "Contraseña incorrecta" });
    }

      // Crear token
    const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return res.json({
        msg: "Login exitoso",
        token
    });

    } catch (error) {
        console.error("Error en login:", error);
        return res.status(500).json({ msg: "Error interno en el servidor" });
    }
}

};
