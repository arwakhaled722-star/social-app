//T>IUser
//model>User
//customized file for user
import { HydratedDocument } from "mongoose";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IUser } from "../interface/user.interface";
import { User } from "../model/user.model";
import { injectable } from "tsyringe";
@injectable()
export class UserRepository extends AbstractRepository<IUser>{ //3shan ywres kol el operations el common
    constructor (){
        super(User);
    }
    async findByEmail(email:string):Promise<HydratedDocument<IUser>|null>{
        return User.findOne({email:email});
    }
}
