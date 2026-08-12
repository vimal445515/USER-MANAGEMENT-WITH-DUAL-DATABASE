import {Role,type User} from "../../generated/client.js";
export interface IUserRepository{
    findByEmail(email:string):Promise<User|null>;
    findById(id:string):Promise<User|null>;
    create(user:{
        email:string,
        name:string,
        password:string,
        role:Role
    }):Promise<User>;
    findAllUserExceptAdmin():Promise<UserResponseDto[]>;
    updateUser(id:string,data:Partial<User>):Promise<User>;
}

export interface UserResponseDto {
    id: string;
    name: string;
    email: string;
    role: Role;
    isActive: boolean;
    createAt: Date;
}