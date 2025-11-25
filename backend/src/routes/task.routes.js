import express from "express";
import { getAllTasks, getTaskById, createTask, updateTask, deleteTask } from "../controllers/task.Controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkRole } from "../middlewares/checkRole.middleware.js";
import { validateTask } from "../middlewares/validateTask.middleware.js";

const router = express.Router();

router.get("/", getAllTasks);
router.get("/:id", getTaskById);

router.post("/", authMiddleware, checkRole("admin"), validateTask, createTask);

router.put("/:id", authMiddleware, checkRole("admin"), validateTask, updateTask);

router.delete("/:id", authMiddleware, checkRole("admin"), deleteTask);

export default router;
