import type{ Request,Response,NextFunction } from "express";
import jwt, { type JwtPayload} from 'jsonwebtoken'
import { UserService } from "../services/user.server.js";
import { PostgresUserRepository } from "../repositories/postgres/user.repository.js";

let userRep = new PostgresUserRepository()
let userService = new UserService(userRep);

export const adminAuthMiddleware = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        let token = req.cookies?.cookie_token
        if(!token){
            throw new Error("Unexpected token error");
        }

        let decode = jwt.verify(token,String(process.env.JWT_SECRET)) as JwtPayload
        console.log(decode.id,decode.email)
        if(!decode.id || !decode.email){
            console.log("this is the problem ");
            return res.status(404).json({success:false,message:"Unauthorized"})
        }
        let user = await userService.userData(decode.email);
        if(user.role != "ADMIN"){
            throw new Error("Only admin can access");
        }
        next()
    }catch(error:any){
        res.status(500).json({success : false , message : error.message})
    }
}