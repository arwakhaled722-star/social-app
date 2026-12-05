import { model, Schema, Types } from "mongoose";

export interface IComment {
    content: string;
    userId: Types.ObjectId;
    postId: Types.ObjectId;
    parentId?: Types.ObjectId | null;
    reactionsCount: number;
    isDeleted: boolean;
}

const schema = new Schema<IComment>(
    {
        content: {
            type: String,
            required: true,
            trim: true,
            minlength: 1,
            maxlength: 500
        },

        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        postId: {
            type: Schema.Types.ObjectId,
            ref: "post",
            required: true
        },

        parentId: {
            type: Schema.Types.ObjectId,
            ref: "comment",
            default: null
        },

        reactionsCount: {
            type: Number,
            default: 0
        },

        isDeleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: {
            createdAt: "createdat",
            updatedAt: "updatedat"
        }
    }
);

export const comment = model<IComment>("comment", schema);