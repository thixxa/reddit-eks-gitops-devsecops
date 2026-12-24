const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`MiniReddit running on port ${PORT}`);
});

module.exports = server;