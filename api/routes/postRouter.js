// routes/postRouter.js
import { Router } from "express";
import * as postController from "../controllers/postController.js";
import * as commentController from "../controllers/commentController.js";
import { authenticate, requireAuthor } from "../middleware/auth.js";

const postRouter = Router();

// posts
postRouter.get("/", postController.getPosts)
postRouter.post("/", authenticate, requireAuthor, postController.createPost)
postRouter.get("/all", authenticate, requireAuthor, postController.getAllPosts)
postRouter.get("/:postId", postController.getPost)
postRouter.put("/:postId", authenticate, requireAuthor, postController.updatePost)
postRouter.delete("/:postId", authenticate, requireAuthor, postController.deletePost)
postRouter.get("/:postId/edit", authenticate, requireAuthor, postController.getPostForEdit)

// comments
postRouter.post("/:postId/comments", authenticate, commentController.makeComment)
postRouter.put("/:postId/comments/:commentId", authenticate, commentController.updateComment)
postRouter.delete("/:postId/comments/:commentId", authenticate, commentController.deleteComment)

export default postRouter;