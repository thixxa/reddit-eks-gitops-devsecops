const pool = require("../config/database");

const getAllPosts = async () => {
  const result = await pool.query(
    "SELECT * FROM posts ORDER BY created_at DESC"
  );

  return result.rows;
};

const getPostById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM posts WHERE id = $1",
    [id]
  );

  return result.rows[0] || null;
};

const createPost = async ({ title, content, community }) => {
  const result = await pool.query(
    `INSERT INTO posts (title, content, community)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, content, community]
  );

  return result.rows[0];
};

const deletePost = async (id) => {
  const result = await pool.query(
    "DELETE FROM posts WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0] || null;
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  deletePost
};