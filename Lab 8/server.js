// CSE343 - Lab 8: Mini-Twitter REST API with Express
// Storage: JavaScript arrays (data resets when the server restarts)

const express = require("express");
const app = express();
app.use(express.json()); // middleware: parse JSON body into req.body

const users = [];    // { id, username, name, bio }
const posts = [];    // { id, userId, title, content, likes: [userId] }
const comments = []; // { id, postId, userId, content }
const follows = [];  // { followerId, followingId }

let nextUserId = 1;
let nextPostId = 1;
let nextCommentId = 1;

const findUser = (id) => users.find((u) => u.id === Number(id));
const findPost = (id) => posts.find((p) => p.id === Number(id));

// ======================= USERS =======================

app.post("/users", (req, res) => {
  const { username, name, bio } = req.body;
  if (!username || !name) return res.status(400).json({ error: "username and name are required" });
  const user = { id: nextUserId++, username, name, bio: bio || "" };
  users.push(user);
  res.status(201).json(user);
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.put("/users/:id", (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  const { username, name, bio } = req.body;
  if (username !== undefined) user.username = username;
  if (name !== undefined) user.name = name;
  if (bio !== undefined) user.bio = bio;
  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "User not found" });
  users.splice(index, 1);
  res.status(204).end();
});

app.get("/users/:id/posts", (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(posts.filter((p) => p.userId === user.id));
});

// ======================= FOLLOWS =======================

// body: { "followerId": 1 }  -> followerId follows :id
app.post("/users/:id/follow", (req, res) => {
  const target = findUser(req.params.id);
  const follower = findUser(req.body.followerId);
  if (!target || !follower) return res.status(404).json({ error: "User not found" });
  const follow = { followerId: follower.id, followingId: target.id };
  follows.push(follow);
  res.status(201).json(follow);
});

app.delete("/users/:id/follow", (req, res) => {
  const index = follows.findIndex(
    (f) => f.followerId === Number(req.body.followerId) && f.followingId === Number(req.params.id)
  );
  if (index === -1) return res.status(404).json({ error: "Not following" });
  follows.splice(index, 1);
  res.status(204).end();
});

app.get("/users/:id/followers", (req, res) => {
  const id = Number(req.params.id);
  res.json(follows.filter((f) => f.followingId === id).map((f) => findUser(f.followerId)));
});

app.get("/users/:id/following", (req, res) => {
  const id = Number(req.params.id);
  res.json(follows.filter((f) => f.followerId === id).map((f) => findUser(f.followingId)));
});

// ======================= POSTS =======================

// body: { "userId": 1, "title": "...", "content": "..." }
app.post("/posts", (req, res) => {
  const { userId, title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: "title and content are required" });
  const post = { id: nextPostId++, userId: Number(userId) || null, title, content, likes: [] };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  res.status(201).json(post);
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });
  posts.splice(index, 1);
  res.status(204).end();
});

// ======================= LIKES =======================

// body: { "userId": 1 }
app.post("/posts/:id/likes", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  const userId = Number(req.body.userId);
  if (!post.likes.includes(userId)) post.likes.push(userId);
  res.status(201).json({ postId: post.id, likes: post.likes.length });
});

app.delete("/posts/:id/likes", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  post.likes = post.likes.filter((id) => id !== Number(req.body.userId));
  res.status(204).end();
});

app.get("/posts/:id/likes", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json({ postId: post.id, count: post.likes.length, users: post.likes });
});

// ======================= COMMENTS =======================

// body: { "userId": 1, "content": "..." }
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (!req.body.content) return res.status(400).json({ error: "content is required" });
  const comment = { id: nextCommentId++, postId: post.id, userId: Number(req.body.userId) || null, content: req.body.content };
  comments.push(comment);
  res.status(201).json(comment);
});

app.get("/posts/:id/comments", (req, res) => {
  res.json(comments.filter((c) => c.postId === Number(req.params.id)));
});

app.delete("/posts/:postId/comments/:commentId", (req, res) => {
  const index = comments.findIndex(
    (c) => c.id === Number(req.params.commentId) && c.postId === Number(req.params.postId)
  );
  if (index === -1) return res.status(404).json({ error: "Comment not found" });
  comments.splice(index, 1);
  res.status(204).end();
});

app.listen(3005,() => {
  console.log("Server running on http://localhost:3005");
});
