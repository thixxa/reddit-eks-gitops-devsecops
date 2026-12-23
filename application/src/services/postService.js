
const posts = [];

let nextId = 1;

const getAllPosts = () => {
  return posts;
};

const getPostById = (id) => {
  return posts.find((post) => post.id === Number(id));
};

const createPost = (title, content, community) => {
  const post = {
    id: nextId++,
    title,
    content,
    community,
    votes: 0,
    createdAt: new Date().toISOString()
  };

  posts.push(post);

  return post;
};

const deletePost = (id) => {
  const index = posts.findIndex(
    (post) => post.id === Number(id)
  );

  if (index === -1) {
    return false;
  }

  posts.splice(index, 1);
  return true;
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  deletePost
};
