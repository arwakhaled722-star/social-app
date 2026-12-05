import { inject, injectable } from "tsyringe";
import { Types } from "mongoose";

import { CommentRepository } from "../repository/comment.repository";
import { PostRepository } from "../../post/repository/post.repository";
import { IComment } from "../model/comment.model";

import { AppError } from "../../../lib/error/error";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class CommentService {

    constructor(
        @inject(TOKENS.CommentRepository)
        private readonly commentRepository: CommentRepository,

        @inject(TOKENS.PostRepository)
        private readonly postRepository: PostRepository
    ) {}

    // Create a comment
    createComment = async (
        content: string,
        userId: string,
        postId: string,
        parentId?: string
    ) => {

        if (!content || !content.trim()) {
            throw new AppError("Comment content is required", 400);
        }

        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }

        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await this.postRepository.getPostById(postId);

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        if (!post.allowsComments) {
            throw new AppError("Comments are disabled for this post", 403);
        }

        let validParentId: Types.ObjectId | null = null;

        if (parentId) {
            if (!Types.ObjectId.isValid(parentId)) {
                throw new AppError("Invalid parent comment ID", 400);
            }

            const parentComment =
                await this.commentRepository.getCommentById(parentId);

            if (!parentComment) {
                throw new AppError("Parent comment not found", 404);
            }

            if (parentComment.postId.toString() !== postId) {
                throw new AppError(
                    "Parent comment does not belong to this post",
                    400
                );
            }

            validParentId = new Types.ObjectId(parentId);
        }

        const commentData: IComment = {
            content: content.trim(),
            userId: new Types.ObjectId(userId),
            postId: new Types.ObjectId(postId),
            parentId: validParentId,
            reactionsCount: 0,
            isDeleted: false
        };

        return this.commentRepository.createComment(commentData);
    };


    // Get all comments belonging to a post
    getCommentsByPost = async (postId: string) => {

        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await this.postRepository.getPostById(postId);

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        return this.commentRepository.getCommentsByPost(postId);
    };


    // Get a single comment
    getCommentById = async (commentId: string) => {

        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        const comment =
            await this.commentRepository.getCommentById(commentId);

        if (!comment) {
            throw new AppError("Comment not found", 404);
        }

        return comment;
    };


    // Update a comment (owner only)
    updateComment = async (
        commentId: string,
        userId: string,
        content: string
    ) => {

        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        if (!content || !content.trim()) {
            throw new AppError("Comment content cannot be empty", 400);
        }

        const existingComment =
            await this.commentRepository.getCommentById(commentId);

        if (!existingComment) {
            throw new AppError("Comment not found", 404);
        }

        if (existingComment.userId.toString() !== userId) {
            throw new AppError(
                "You are not authorized to update this comment",
                403
            );
        }

        return this.commentRepository.updateComment(
            commentId,
            content.trim()
        );
    };


    // Delete a comment (comment owner OR post owner)
    deleteComment = async (
        commentId: string,
        userId: string
    ) => {

        if (!Types.ObjectId.isValid(commentId)) {
            throw new AppError("Invalid comment ID", 400);
        }

        const existingComment =
            await this.commentRepository.getCommentById(commentId);

        if (!existingComment) {
            throw new AppError("Comment not found", 404);
        }

        const isCommentOwner =
            existingComment.userId.toString() === userId;

        const post = await this.postRepository.getPostById(
            existingComment.postId.toString()
        );

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        const isPostOwner = post.userId.toString() === userId;

        if (!isCommentOwner && !isPostOwner) {
            throw new AppError(
                "You are not authorized to delete this comment",
                403
            );
        }

        return this.commentRepository.deleteComment(commentId);
    };
}