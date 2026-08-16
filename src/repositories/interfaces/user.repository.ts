import {type User} from "../../generated/client.js";
import type { IBaseRepository } from "./base.repository.ts";
import type { createUserData } from "../postgres/user.repository.ts";
export interface IUserRepository extends IBaseRepository<User,createUserData,Partial<User>>{
    findByEmail(email:string):Promise<User|null>;
    
    findAllUserExceptAdmin():Promise<User[]>;
    
}

export interface UserResponseDto {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createAt: Date;
}