
const postService = require("../services/postService");

const getPosts = (req, res) => {
  const posts = postService.getAllPosts();

  res.status(200).json({
    success: true,
    count: posts.length,
    data: posts
  });
};

const getPost = (req, res) => {
  const post = postService.getPostById(req.params.id);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: "Post not found"
    });
  }

  res.status(200).json({
    success: true,
    data: post
  });
};

const createPost = (req, res) => {
  const { title, content, community } = req.body;

  if (
    typeof title !== "string" || !title.trim() ||
    typeof content !== "string" || !content.trim() ||
    typeof community !== "string" || !community.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title, content and community are required"
    });
  }

  const post = postService.createPost(
    title.trim(),
    content.trim(),
    community.trim()
  );

  res.status(201).json({
    success: true,
    data: post
  });
};

const deletePost = (req, res) => {
  const deleted = postService.deletePost(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Post not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Post deleted successfully"
  });
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  deletePost
};
