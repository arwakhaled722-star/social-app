import { Request, Response, NextFunction } from "express";
import { AuthService } from "../service/auth.service";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { setCookies } from "../utils/hash";
import { Message } from "node-mailjet";
import { success } from "zod";
@injectable()
export class AuthController {
    constructor(@inject (TOKENS.AuthService)private readonly authService:AuthService){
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
    login=async(req: Request, res: Response, next: NextFunction)=>{
        try{
            const{email,password,fcmToken}=req.body;
            const{accessToken,refreshToken}=await this.authService.login({email,password,fcmToken})
           setCookies(res,accessToken,refreshToken);
           res.json({Message:'user logged-in successfully',success:true})
        }catch(error){
            next(error);
        }
    }

}

