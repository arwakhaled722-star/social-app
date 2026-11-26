import {model,Schema} from 'mongoose';
import {Gender,Provider}from"../../auth/enum/enum";
import { IUser } from '../interface/user.interface';
import { HydratedDocument } from 'mongoose';
// shape or contract User
export type UserDocument=HydratedDocument<IUser>;                                                   
const schema=new Schema<IUser>({ //<> 3shan ymshy 3la structure da
    userName:{
        type:String,
        required:true,
        trim:true,
        minlength:2,
        maxlength:20
    },
    email:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        lowercase:true
    },
    password:{
        type:String,
        required:function (this){      //"this" in ts refer to schema
            return this.provider===Provider.LOCAL;
        },
        trim:true,
    },
    provider:{
        type:Number, //3shan el choices 0,1,2 "numbers"
        default:Provider.LOCAL, //by default=0
        enum:Provider

    },
    gender:{
        type:Number,
        default:Gender.MALE,
        enum:Gender
    },
    isVerified: {
    type: Boolean,
    default: false
    },
    isTwoStepEnabled: {
    type: Boolean,
    default: false
},
});
export const User=model('User',schema);