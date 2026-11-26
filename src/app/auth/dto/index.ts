import { Gender } from "../enum/enum";
//contracts l ay data htgely
export interface RegisterDto{
    userName:string;
    email:string;
    password:string;
    phoneNumber?:string;
    gender?:Gender;
}
export interface LoginDto{
    email:string;
    password:string;
}
export interface SendOtpDto{
    email:string;
}
export interface VerfifyAccountDto{
    email:string;
    code:string;
}
