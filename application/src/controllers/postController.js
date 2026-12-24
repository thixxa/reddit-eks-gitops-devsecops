const postService = require("../services/postService");

const getPosts = async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    next(error);
  }
};

const getPost = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);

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
  } catch (error) {
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, content, community } = req.body;

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      typeof community !== "string" ||
      !title.trim() ||
      !content.trim() ||
      !community.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, content and community are required"
      });
    }

    if (title.trim().length > 200 || community.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Title must be at most 200 characters and community at most 100 characters"
      });
    }

    const post = await postService.createPost({
      title: title.trim(),
      content: content.trim(),
      community: community.trim()
    });

    res.status(201).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await postService.deletePost(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  deletePost
};