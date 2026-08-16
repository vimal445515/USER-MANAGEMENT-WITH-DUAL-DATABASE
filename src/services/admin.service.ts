import  type {User} from "../generated/client.ts"
import type { IUserRepository} from "../repositories/interfaces/user.repository.ts"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import type { UserResponseDto } from "../dto/user/userResponse.dto.ts";
import { userQueue } from "../queues/user.queue.ts";
import { UserMapper } from "../mappers/user.mapper.ts";
import type { LoginDto } from "../dto/user/userRequest.dto.ts";
import type { createUserData } from "../repositories/postgres/user.repository.ts";
export class AdminService {
    constructor(private _userRepo:IUserRepository){
    }

    async loginAdmin(data:LoginDto):Promise<{user:UserResponseDto,token:string}>{
        const {email,password} = data
        let resposne = await this._userRepo.findByEmail(email)
        if(!resposne){
            throw new Error("User not found");
        }

        let checkPassword = await bcrypt.compare(password, resposne.password)
        if(!checkPassword){
            throw new Error("Invalid password");
        }

        const token = jwt.sign({name:resposne.name,email:resposne.email,id:resposne.id,role:resposne.role},String(process.env.JWT_SECRET),{expiresIn:'1d'})

        let user = UserMapper.toResponse(resposne);
        return {user,token}
    }

    async getUserService():Promise<UserResponseDto[]>{
        let users = await this._userRepo.findAllUserExceptAdmin()
        if(!users){
            throw new Error("users not found");
        }

        return UserMapper.usersResposne(users);
    }

    async updateUserStatus(userId:string,isActive:boolean):Promise<UserResponseDto>{
        const updateUser = await this._userRepo.update(userId,{isActive});

        //do queuenig
        await userQueue.add('update-user',{
            id:updateUser.id,
            isActive:updateUser.isActive
        },{
            attempts:5,backoff:{type:"exponential",delay:2000}
        }) 

        return UserMapper.toResponse(updateUser)
    }

    async userData(id:string):Promise<UserResponseDto>{
        let user = await this._userRepo.findById(id);
        if(!user){
            throw new Error("user not found");
        }

        return UserMapper.toResponse(user)
    }
}
