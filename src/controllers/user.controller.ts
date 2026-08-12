import type {Request,Response} from "express"
import { UserService } from "../services/user.server.js"
import { PostgresUserRepository } from "../repositories/postgres/user.repository.js"

export class UserController {
    private _userService:UserService
    constructor(){
        const userRepo = new PostgresUserRepository()
        this._userService = new UserService(userRepo)
    }

    register = async (req:Request,res:Response)=>{
        try{
            const {name,email,password} = req.body
            if(!name||!email||!password){
                throw new Error("All fields required");
            }

            if(!email.includes("@")){
                throw new Error("Invalid email");
            }

            if(password.length < 6){
                throw new Error("password must be 6 letters");
            }

            const user = await this._userService.registerUser(req.body);
            res.status(200).json({
                success:true,
                message:"User registered successfully",
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    role:user.role,
                    isActive:user.isActive
                }
            })
        }catch(error:any){
            res.status(400).json({success:false,message:error.message});
        }
    }



    login = async (req:Request,res:Response)=>{
        try{
            const {email,password} = req.body
            if (!email || !password) {
            throw new Error("Email and password are required");
            }
            if (!email.includes("@")) {
                throw new Error("Invalid email");
            }

            const {user,token} = await this._userService.loginUser(email,password)

            res.cookie("cookie_token",token,{
                httpOnly:true,
                secure:false,
                sameSite:"strict",
                maxAge:24*60*60*1000
            })

            res.status(200).json({
                success:true,
                message:"Login successfully",
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    role:user.role,
                    isActive:user.isActive
                }
            })


        }catch (error: any) {
      res.status(400).json({ success: false, message: error.message })
    }
    }

    logout = async (req:Request,res:Response)=>{
        try{
            res.clearCookie("cookie_token",{
                httpOnly:true,
                secure:false,
                sameSite:"strict"
            })
            res.status(200).json({
                success:true,
                message:"Logout successfully"
            })
        }catch (error: any) {
            res.status(500).json({ success: false, message: error.message })
    }
    }


    profile = async (req: Request, res: Response) => {
    try {
         console.log("in controller:",(req as any).userEmail)
      let email = (req as any).userEmail

      if (!email) {
        throw new Error("Unexpected token error");
      }

      let user = await this._userService.userData(email)

      if (!user) {
        throw new Error("User not found with Email");
      }

      res.status(200).json({
        success: true,
        message:"User Fetched",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive
        }
      })

    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message })
    }
  }

}