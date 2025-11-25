import { pool } from "../config/database.js";

export const getAllTasks = async () => {
  const [rows] = await pool.execute('SELECT * FROM tasks');
  return rows;
};

export const getTaskById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
  return rows[0];
};

export const createTask = async (title, description, userId) => {
  const [result] = await pool.execute(
    'INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)',
    [title, description, userId]
  );
  return { id: result.insertId, title, description, userId };
};

export const updateTask = async (id, title, description) => {
  await pool.execute(
    'UPDATE tasks SET title = ?, description = ? WHERE id = ?',
    [title, description, id]
  );
  return { id, title, description };
};

export const deleteTask = async (id) => {
  await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
  return { id };
};

