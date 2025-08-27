import express from "express";
import {
  addComment,
  createPost,
  getPost,
  postLike,
} from "../controller/postController.js";
import { authMiddleware } from "../authMiddleware/authMIddleware.js";

const router = express.Router();

// router.post("/getPost/:id",getById);
router.post("/create-post", authMiddleware, createPost);
router.get("/get-posts", authMiddleware, getPost);
router.post("/comment", authMiddleware, addComment);
router.post("/like", authMiddleware, postLike);
export default router;
