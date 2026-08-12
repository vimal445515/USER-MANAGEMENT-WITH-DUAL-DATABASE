import  type {Request,Response} from "express"

import { PostgresUserRepository } from "../repositories/postgres/user.repository.js"
import { AdminService } from "../services/admin.service.js"


export class AdminController {
    private _adminService:AdminService
    constructor() {
        const userRepo = new PostgresUserRepository();
        this._adminService = new AdminService(userRepo);
    }

    login = async (req:Request,res:Response) =>{
        try{
            const {email,password} = req.body
            
            if(!email || !password){
                throw new Error("Email and password Required");
            }

            if(!email.includes("@")){
                throw new Error("Invalid Email");
            }

            let {user,token} = await this._adminService.loginAdmin(email,password)

            res.cookie('cookie_token',token,{
                httpOnly:true,
                secure:false,
                sameSite:"strict",
                maxAge: 24*60*60*1000
            })

            res.status(200).json({
                success:true,
                message:"login successfully",
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    role:user.role,
                    isActive:user.isActive
                }
            })
        }catch(error:any){
            console.log(error)
            res.status(401).json({success:false,message:error.message})
        }
    }

    getUsers = async (req:Request,res:Response)=>{
        try{
            let users = await this._adminService.getUserService()
            if(!users){
                throw new Error("users not found")
            }

            res.status(200).json({
                success:true,
                message:"users featch successfully",
                users:users
            })
        }catch(error:any){
            res.status(500).json({success:false,message:error.message})
        }
    }

    getUser = async (req: Request, res: Response) => {
        try {

            let userId = req.params.id as string

            let user = await this._adminService.userData(userId)

            if (!user) {
                throw new Error("User not found");
            }

            res.status(200).json({
                success: true,
                message:"USERS FETCH SUCCESSFULLY",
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

    changeUserStatus = async (req: Request, res: Response) => {
        try {

            const userId = req.params.id as string
            const { isActive } = req.body

            let user = await this._adminService.updateUserStatus(userId, isActive)

            res.status(200).json({
                success: true,
                message: 'User Status Updated',
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isActive: user.isActive
                }
            })

        } catch (error: any) {
            res.status(200).json({ success: false, message: error.message })
        }
    }

    logout = async (req:Request,res:Response)=>{
        try{
            res.clearCookie('cookie_token',{
                httpOnly:true,
                secure:false,
                sameSite:"strict"
            })

            res.status(200).json({
                success:true,
                message:"Logout successfully"
            })
        }catch(error:any){
        res.status(500).json({success:false,message:error.message})
    }
    }
}