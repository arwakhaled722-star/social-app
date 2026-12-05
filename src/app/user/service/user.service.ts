import {ICloudProvider} from "../../../pkg/cloud/cloud.interface";
import {s3CloudProvider} from "../../../lib/cloud/init";
import { UserRepository } from "../repository/user.repository";
import * as fs from "node:fs";
import {AppError} from "../../../lib/error/error";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
@injectable()
export class UserService {
    //private readonly cloudProvider: ICloudProvider = s3CloudProvider;
    constructor(@inject(TOKENS.UserRepository) private readonly userRepository:UserRepository,
               @inject(TOKENS.CloudProvider)private readonly cloudProvider:ICloudProvider){

    }

    uploadProfilePicture = async (file: Express.Multer.File, userId: string) => {
        file.buffer = fs.readFileSync(file.path);
        const key = await this.cloudProvider.uploadFile(file, `users/${userId}`);
        await this.userRepository.update({_id: userId}, {profilePicturePath: key});
    }

    generatePresignedUrl = async (file: Partial<Express.Multer.File>, userId: string) => {
        return await this.cloudProvider.generatePresignedUrl(file, `users/${userId}`);
    }
    deleteProfilePicture = async (userId: string) => {
        const user = await this.userRepository.getOne({_id: userId});
        if (!user?.profilePicturePath) {
            throw new AppError('Profile Pic not found', 404);
        }
        await this.cloudProvider.deleteFile(user?.profilePicturePath);
        await this.userRepository.update({_id: userId}, {$unset: {profilePicturePath: ''}});
    }
}

//"presigned url"
// ? FE send request to BE
// ? BE (generate link) send response with url
// ? FE request with attachment to S3