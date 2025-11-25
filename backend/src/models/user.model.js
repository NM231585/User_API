import { pool } from "../config/database.js";

export const User = {
  async findByUsername(username) {
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE username = ?", 
      [username]
    );
    return rows[0];
  },

  async create(username, hash, role) {
    await pool.query(
      "INSERT INTO usuarios (username, password, role) VALUES (?, ?, ?)",
      [username, hash, role]
    );
  }
};

