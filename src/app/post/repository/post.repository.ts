import { injectable } from "tsyringe";
import { Model,Types } from "mongoose";

import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IPost, post } from "../model/post.model";

@injectable()
export class PostRepository extends AbstractRepository<IPost> {

    constructor() {
        super(post as unknown as Model<IPost>);
    }

    // Create a new post
    async createPost(data: IPost) {
        return this.create(data);
    }

    // Get all posts belonging to a specific user
    async getMyPosts(userId: Types.ObjectId) {
        return post.find({
            userId,
            isDeleted: false
        });
    }

    // Get a single post by ID
    async getPostById(postId: string) {
        return this.getOne({
            _id: postId,
            isDeleted: false
        });
    }

    // Update an existing post
    async updatePost(postId: string, data: Partial<IPost>) {
        return post.findOneAndUpdate(
            {
                _id: postId,
                isDeleted: false
            },
            {
                $set: data
            },
            {
                new: true,
                runValidators: true
            }
        );
    }

    // Soft delete a post
    async deletePost(postId: string) {
        return post.findOneAndUpdate(
            {
                _id: postId,
                isDeleted: false
            },
            {
                $set: {
                    isDeleted: true
                }
            },
            {
                new: true
            }
        );
    }
}

export default new PostRepository();