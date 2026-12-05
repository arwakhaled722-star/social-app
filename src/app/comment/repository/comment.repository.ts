import { injectable } from "tsyringe";
import { Model } from "mongoose";

import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IComment, comment } from "../model/comment.model";

@injectable()
export class CommentRepository extends AbstractRepository<IComment> {

    constructor() {
        super(comment as unknown as Model<IComment>);
    }

    // Create a new comment
    async createComment(data: IComment) {
        return this.create(data);
    }

    // Get all comments belonging to a specific post
    async getCommentsByPost(postId: string) {
        return comment.find({
            postId,
            isDeleted: false
        });
    }

    // Get a single comment by ID
    async getCommentById(commentId: string) {
        return comment.findOne({
            _id: commentId,
            isDeleted: false
        });
    }

    // Update an existing comment
    async updateComment(commentId: string, content: string) {
        return comment.findOneAndUpdate(
            {
                _id: commentId,
                isDeleted: false
            },
            {
                $set: { content }
            },
            {
                new: true,
                runValidators: true
            }
        );
    }

    // Soft delete a comment
    async deleteComment(commentId: string) {
        return comment.findOneAndUpdate(
            {
                _id: commentId,
                isDeleted: false
            },
            {
                $set: { isDeleted: true }
            },
            {
                new: true
            }
        );
    }
}

export default new CommentRepository();