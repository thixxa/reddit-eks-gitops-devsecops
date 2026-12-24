require("dotenv").config();

process.env.DATABASE_URL = process.env.DATABASE_URL_TEST;

const { test, before, after, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../src/app");
const pool = require("../src/config/database");

before(async () => {
  await pool.query("SELECT 1");
});

beforeEach(async () => {
  await pool.query("DELETE FROM posts");
});

after(async () => {
  await pool.end();
});

test("GET /api/posts should return an empty list", async () => {
  const response = await request(app)
    .get("/api/posts");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 0);
  assert.deepEqual(response.body.data, []);
});

test("POST /api/posts should create a post", async () => {
  const response = await request(app)
    .post("/api/posts")
    .send({
      title: "Automated Test Post",
      content: "Testing MiniReddit API",
      community: "devops"
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Automated Test Post");
  assert.equal(response.body.data.community, "devops");
});

test("POST /api/posts should reject invalid data", async () => {
  const response = await request(app)
    .post("/api/posts")
    .send({
      title: "",
      content: "Testing invalid data",
      community: "devops"
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test("GET /api/posts/:id should return a post", async () => {
  const created = await pool.query(
    `INSERT INTO posts (title, content, community)
     VALUES ($1, $2, $3)
     RETURNING id`,
    ["Test Retrieval", "Testing post retrieval", "devops"]
  );

  const postId = created.rows[0].id;

  const response = await request(app)
    .get(`/api/posts/${postId}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.data.title, "Test Retrieval");
});

test("DELETE /api/posts/:id should delete a post", async () => {
  const created = await pool.query(
    `INSERT INTO posts (title, content, community)
     VALUES ($1, $2, $3)
     RETURNING id`,
    ["Test Deletion", "Testing post deletion", "devops"]
  );

  const postId = created.rows[0].id;

  const response = await request(app)
    .delete(`/api/posts/${postId}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  const result = await pool.query(
    "SELECT * FROM posts WHERE id = $1",
    [postId]
  );

  assert.equal(result.rows.length, 0);
});