import {NextFunction, Request, Response} from "express";
import { UserService } from "../service/user.service";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
@injectable()
export class UserController {
    constructor(@inject (TOKENS.UserService )private readonly userService :UserService){

    }
    uploadProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.userService.uploadProfilePicture(req.file as Express.Multer.File, '6aecc8b638bf98b0a07be06f');
            res.json({message: "profile picture uploaded", success: true});
        } catch (error) {
            next(error);
        }
    }

    generatePresignedUrl = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {fileName, contentType} = req.body;
            const url = await this.userService.generatePresignedUrl({
                mimetype: contentType,
                originalname: fileName
            }, '6aecc8b638bf98b0a07be06f');
            res.json({message: "OK", success: true, data: {url}});
        } catch (error) {
            next(error);
        }
    }

    deleteProfilePic = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.userService.deleteProfilePicture('6aecc8b638bf98b0a07be06f');
            res.json({message: "profile picture deleted", success: true});
        } catch (error) {
            next(error);
        }
    }
}
