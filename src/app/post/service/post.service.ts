import { inject, injectable } from "tsyringe";
import { Types } from "mongoose";

import { PostRepository } from "../repository/post.repository";
import { IPost } from "../model/post.model";

import { AppError } from "../../../lib/error/error";
import { TOKENS } from "../../../lib/di/tokens";

@injectable()
export class PostService {

    constructor(
        @inject(TOKENS.PostRepository)
        private readonly postRepository: PostRepository
    ) {}

    // 1. Create Post
    createPost = async (
        content: string,
        userId: string,
        allowsComments: boolean = true
    ) => {

        if (!content || !content.trim()) {
            throw new AppError("Post content is required", 400);
        }

        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }

        const postData: IPost = {
            content: content.trim(),
            userId: new Types.ObjectId(userId),
            commentsCount: 0,
            reactionsCount: 0,
            allowsComments,
            isDeleted: false
        };

        return this.postRepository.createPost(postData);
    };


    // 2. Get All Posts Of Logged-in User
    getMyPosts = async (userId: string) => {

        if (!Types.ObjectId.isValid(userId)) {
            throw new AppError("Invalid user ID", 400);
        }

        return this.postRepository.getMyPosts(
            new Types.ObjectId(userId)
        );
    };


    // 3. Get Single Post
    getPostById = async (postId: string) => {

        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const post = await this.postRepository.getPostById(postId);

        if (!post) {
            throw new AppError("Post not found", 404);
        }

        return post;
    };


    // 4. Update Post
    updatePost = async (
        postId: string,
        userId: string,
        data: Partial<IPost>
    ) => {

        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const existingPost = await this.postRepository.getPostById(postId);

        if (!existingPost) {
            throw new AppError("Post not found", 404);
        }

        // Check ownership
        if (existingPost.userId.toString() !== userId) {
            throw new AppError("You are not authorized to update this post", 403);
        }

        const updateData: Partial<IPost> = {};

        if (data.content !== undefined) {
            if (!data.content.trim()) {
                throw new AppError("Post content cannot be empty", 400);
            }

            updateData.content = data.content.trim();
        }

        if (data.allowsComments !== undefined) {
            updateData.allowsComments = data.allowsComments;
        }

        if (Object.keys(updateData).length === 0) {
            throw new AppError("No valid fields provided for update", 400);
        }

        return this.postRepository.updatePost(postId, updateData);
    };


    // 5. Delete Post
    deletePost = async (
        postId: string,
        userId: string
    ) => {

        if (!Types.ObjectId.isValid(postId)) {
            throw new AppError("Invalid post ID", 400);
        }

        const existingPost = await this.postRepository.getPostById(postId);

        if (!existingPost) {
            throw new AppError("Post not found", 404);
        }

        // Check ownership
        if (existingPost.userId.toString() !== userId) {
            throw new AppError("You are not authorized to delete this post", 403);
        }

        return this.postRepository.deletePost(postId);
    };

}