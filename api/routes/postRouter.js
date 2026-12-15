// routes/postRouter.js
import { Router } from "express";
import * as postController from "../controllers/postController.js";
import * as commentController from "../controllers/commentController.js";

const postRouter = Router();

// posts
postRouter.get("/", postController.getPosts)
postRouter.post("/", postController.createPost)
postRouter.get("/:postId", postController.getPost)
postRouter.put("/:postId", postController.updatePost)
postRouter.delete("/:postId", postController.deletePost)

// comments
postRouter.post("/:postId/comments", commentController.createComment)
postRouter.put("/:postId/comments/:commentId", commentController.updateComment)
postRouter.delete("/:postId/comments/:commentId", commentController.deleteComment)

export default postRouter;