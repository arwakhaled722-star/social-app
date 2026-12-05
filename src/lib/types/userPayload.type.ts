import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../../app/user/interface/user.interface";

export type IUserPayload=JwtPayload&Partial<IUser>