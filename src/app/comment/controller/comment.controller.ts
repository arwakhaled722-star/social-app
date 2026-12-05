import { Request, Response, NextFunction } from "express";
import { inject, injectable } from "tsyringe";

import { CommentService } from "../service/comment.service";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class CommentController {

    constructor(
        @inject(TOKENS.CommentService)
        private readonly commentService: CommentService
    ) {}

    // Create comment
    createComment = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;

            const { content, postId, parentId } = req.body;

            const newComment = await this.commentService.createComment(
                content,
                userId,
                postId,
                parentId
            );

            return res.status(201).json({
                success: true,
                message: "Comment created successfully",
                data: newComment
            });

        } catch (error) {
            next(error);
        }
    };


    // Get all comments belonging to a post
    getCommentsByPost = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const postId = Array.isArray(req.params.postId)
                ? req.params.postId[0]
                : req.params.postId;

            const comments =
                await this.commentService.getCommentsByPost(postId);

            return res.status(200).json({
                success: true,
                message: "Comments retrieved successfully",
                data: comments
            });

        } catch (error) {
            next(error);
        }
    };


    // Get single comment
    getCommentById = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const commentId = Array.isArray(req.params.commentId)
                ? req.params.commentId[0]
                : req.params.commentId;

            const comment =
                await this.commentService.getCommentById(commentId);

            return res.status(200).json({
                success: true,
                message: "Comment retrieved successfully",
                data: comment
            });

        } catch (error) {
            next(error);
        }
    };


    // Update comment
    updateComment = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;

            const commentId = Array.isArray(req.params.commentId)
                ? req.params.commentId[0]
                : req.params.commentId;

            const { content } = req.body;

            const updatedComment =
                await this.commentService.updateComment(
                    commentId,
                    userId,
                    content
                );

            return res.status(200).json({
                success: true,
                message: "Comment updated successfully",
                data: updatedComment
            });

        } catch (error) {
            next(error);
        }
    };


    // Delete comment
    deleteComment = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const userId = req.user?.id as string;

            const commentId = Array.isArray(req.params.commentId)
                ? req.params.commentId[0]
                : req.params.commentId;

            await this.commentService.deleteComment(commentId, userId);

            return res.status(200).json({
                success: true,
                message: "Comment deleted successfully"
            });

        } catch (error) {
            next(error);
        }
    };
}