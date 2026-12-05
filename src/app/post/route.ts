import { Router } from "express";
import { container } from "tsyringe";

import { PostController } from "./controller/post.controller";
import { TOKENS } from "../../lib/di/tokens";
import { authGuard } from "../../lib/auth/authGuard";

const router = Router();

const postController = container.resolve<PostController>(
    TOKENS.PostController
);

router.use(authGuard);

router.post("/", postController.createPost);
router.get("/", postController.getMyPosts);
router.get("/:postId", postController.getPostById);
router.patch("/:postId", postController.updatePost);
router.delete("/:postId", postController.deletePost);

export default router;