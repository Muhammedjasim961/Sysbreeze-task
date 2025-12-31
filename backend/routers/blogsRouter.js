const express = require("express");
const blogController = require("../controllers/blogController.js");
const router = express.Router();

router.get("/blogs", blogController.getAllBlogs);
router.post("/insert", blogController.createBlog);
router.get("/getById/:id", blogController.getBlogById);
router.put("/update/:id", blogController.updateBlog);
router.delete("/deleteBlog/:id", blogController.deleteBlog);
router.get("/test", (req, res) => {
  res.json({ ok: true });
});
module.exports = router;
