import { Request, Response, NextFunction } from "express";
import authService from "../service/auth.service";

class AuthController {
    private authService=authService;
    constructor(){
    }

    register=async(req: Request, res: Response, next: NextFunction)=> {
        try {
            const user = await this.authService.register(req.body);

            return res.status(201).json({
                message: "User registered successfully",
                success:true,
                data: user
            });

        } catch (error) {
            next(error);
        }
    }

}

export default new AuthController();