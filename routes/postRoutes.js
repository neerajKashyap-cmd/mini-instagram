const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// Create Page
router.get("/create", auth, (req, res) => {
  res.render("createPost");
});

// Create Post
router.post("/create", auth, upload.single("image"), async (req, res) => {
  await Post.create({
    title: req.body.title,
    content: req.body.content,
    image: req.file ? req.file.filename : null,
    user: req.user.id
  });

  res.redirect("/posts/feed");
});

// Feed with Pagination
router.get("/feed", auth, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 4;
  const skip = (page - 1) * limit;

  const posts = await Post.find()
    .populate("user")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Post.countDocuments();
  const totalPages = Math.ceil(total / limit);

  res.render("feed", { posts, page, totalPages });
});

// Delete
router.get("/delete/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (post.user.toString() !== req.user.id)
    return res.send("Not authorized");

  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/posts/feed");
});

module.exports = router;