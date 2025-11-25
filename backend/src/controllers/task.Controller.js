
import * as Task from '../models/Task.model.js';

export const getAllTasks = async (req, res) => {
    res.json(await Task.getAllTasks());
};

export const getTaskById = async(req, res) => {
    const task = await Task.getTaskById(req.params.id);
    if (!task) return res.status(404).json({error:('Tarea no encontrada')});
    res.json(task);
};

export const createTask = async (req, res) => {
    const task = await Task.createTask(req.body.title, req.body.description, req.body.userId);
    res.status(201).json({message: "Tarea creada", data: task});
}

export const updateTask = async(req, res) =>{
    const task = await Task.updateTask(req.params.id, req.body.title, req.body.description);
    res.json({message: "Tarea actualizada", data: task});
}

export const deleteTask =async (req, res) => {
    await Task.deleteTask(req.params.id);
    res.json({message: "Tarea eliminada"});
}
