import type { IUserRepository } from "../repositories/interfaces/user.repository.js";
import {Role, type User} from '../generated/client.js'
import  jwt  from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { userQueue } from "../queues/user.queue.js";
export  class UserService {
    constructor(private _userRepo:IUserRepository){}
    async registerUser(data:{name:string,email:string,password:string,role?:Role}):Promise<User>{
        const existingUser = await this._userRepo.findByEmail(data.email);
        if(existingUser){
            throw new Error("User already exists")
        }

        const hashedPassword = await bcrypt.hash(data.password,10)
    

        const role = "USER"
        let user = await this._userRepo.create({
            email:data.email,
            password:hashedPassword,
            name:data.name,
            role:role
        })

        //queue process
        const job = await userQueue.add('sync-user',{
          id:user.id,
          email:user.email,
          name:user.name,
          role:user.role,
          passowrd:user.password,
          isActive:user.isActive,
          createdAt:user.createAt
        },{attempts:5,backoff:{
          type:"exponential",delay:2000
        },removeOnComplete:true,removeOnFail:false})
        console.log("worker stared adding into queue",job.id)

        return user;
    }


    async loginUser(email: string, password: string): Promise<{ user: User, token: string }> {

    let user = await this._userRepo.findByEmail(email)

    if (!user) {
      throw new Error("User  not found with this email");
    }

    if (!user.isActive) {
      throw new Error("User account blocked");
    }
    let checkPassword = await bcrypt.compare(password, user.password)

    if (!checkPassword) {
      throw new Error("Invalid password");
    }

    let token = jwt.sign({id:user.id,email:user.email,name:user.name},String(process.env.JWT_SECRET),{expiresIn:"1d"})

    return { user, token}
  }

  async userData(email : string) : Promise<User>{
    let user = await this._userRepo.findByEmail(email)

    if(!user){
      throw new Error("User not found with this email");
    }

    return user
  }



}