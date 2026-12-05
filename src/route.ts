import { Router } from "express";

import postRouter from "./app/post/route";
import commentRouter from "./app/comment/route";

export const router = Router();

router.use("/post", postRouter);
router.use("/comment", commentRouter);