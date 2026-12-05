import { Request, Response, NextFunction } from "express";
import { inject, injectable } from "tsyringe";

import { PostService } from "../service/post.service";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class PostController {

    constructor(
        @inject(TOKENS.PostService)
        private readonly postService: PostService
    ) {}

    // 1. Create Post
    createPost = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;
            const { content, allowsComments } = req.body;

            const post = await this.postService.createPost(
                content,
                userId,
                allowsComments
            );

            return res.status(201).json({
                success: true,
                message: "Post created successfully",
                data: post
            });

        } catch (error) {
            next(error);
        }
    };


    // 2. Get All My Posts
    getMyPosts = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;

            const posts = await this.postService.getMyPosts(userId);

            return res.status(200).json({
                success: true,
                message: "Posts retrieved successfully",
                data: posts
            });

        } catch (error) {
            next(error);
        }
    };
    // 3. Get Single Post
    getPostById = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const postId = Array.isArray(req.params.postId)?
             req.params.postId[0]: req.params.postId;

            const post = await this.postService.getPostById(postId);

            return res.status(200).json({
                success: true,
                message: "Post retrieved successfully",
                data: post
            });

        } catch (error) {
            next(error);
        }
    };


    // 4. Update Post
    updatePost = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;
            const postId = Array.isArray(req.params.postId)?
            req.params.postId[0]: req.params.postId;
            const { content, allowsComments } = req.body;

            const updatedPost = await this.postService.updatePost(
                postId,
                userId,
                {
                    content,
                    allowsComments
                }
            );

            return res.status(200).json({
                success: true,
                message: "Post updated successfully",
                data: updatedPost
            });

        } catch (error) {
            next(error);
        }
    };


    // 5. Delete Post
    deletePost = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;
            const { postId } = req.params;

            await this.postService.deletePost(Array.isArray(postId) ?
             postId[0] : postId,userId
            );

            return res.status(200).json({
                success: true,
                message: "Post deleted successfully"
            });

        } catch (error) {
            next(error);
        }
    };

}