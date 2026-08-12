import type{ Request,Response,NextFunction } from "express";
import jwt, { type JwtPayload} from 'jsonwebtoken'

export const userAuthMiddleware = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        console.log(req)
        let token = req.cookies?.cookie_token
        if(!token){
            throw new Error("Unexpected token error");
        }

        let decode = jwt.verify(token,String(process.env.JWT_SECRET)) as JwtPayload

        if(!decode.id || !decode.email){
            return res.status(404).json({success:false,message:"Unauthorized"})
        }
        (req as any).userEmail = decode.email;
        console.log("in middleware:",decode.email)

        next()
    }catch(error:any){
        res.status(500).json({success : false , message : error.message})
    }
}