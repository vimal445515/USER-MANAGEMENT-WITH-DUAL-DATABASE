import  type {User} from "../generated/client.js"
import type { IUserRepository,UserResponseDto } from "../repositories/interfaces/user.repository.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { userQueue } from "../queues/user.queue.js";



export class AdminService {
    constructor(private _userRepo:IUserRepository){
    }

    async loginAdmin(email:string,password:string):Promise<{user:User,token:string}>{
        let user = await this._userRepo.findByEmail(email)
        if(!user){
            throw new Error("User not found");
        }

        let checkPassword = await bcrypt.compare(password, user.password)
        if(!checkPassword){
            throw new Error("Invalid password");
        }

        const token = jwt.sign({name:user.name,email:user.email,id:user.id,role:user.role},String(process.env.JWT_SECRET),{expiresIn:'1d'})


        return {user,token}
    }

    async getUserService():Promise<UserResponseDto[]>{
        let users = await this._userRepo.findAllUserExceptAdmin()
        if(!users){
            throw new Error("users not found");
        }

        return users
    }

    async updateUserStatus(userId:string,isActive:boolean){
        const updateUser = await this._userRepo.updateUser(userId,{isActive});

        //do queuenig
        await userQueue.add('update-user',{
            id:updateUser.id,
            isActive:updateUser.isActive
        },{
            attempts:5,backoff:{type:"exponential",delay:2000}
        }) 

        return updateUser
    }

    async userData(id:string):Promise<User>{
        let user = await this._userRepo.findById(id);
        if(!user){
            throw new Error("user not found");
        }

        return user
    }
}
