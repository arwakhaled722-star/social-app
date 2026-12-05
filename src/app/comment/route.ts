import { Router } from "express";
import { container } from "tsyringe";

import { CommentController } from "./controller/comment.controller";
import { TOKENS } from "../../lib/di/tokens";
import { authGuard } from "../../lib/auth/authGuard";

const router = Router();

const commentController = container.resolve<CommentController>(
    TOKENS.CommentController
);

// All comment routes require authentication
router.use(authGuard);

// Create a comment
router.post("/", commentController.createComment);

// Get all comments belonging to a post
router.get("/post/:postId", commentController.getCommentsByPost);

// Get a single comment
router.get("/:commentId", commentController.getCommentById);

// Update a comment
router.patch("/:commentId", commentController.updateComment);

// Delete a comment
router.delete("/:commentId", commentController.deleteComment);

export default router;