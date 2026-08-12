import express from "express"
import { UserController } from "../controllers/user.controller.js"
import { userAuthMiddleware } from "../middlewares/user.middleware.js"

const router = express.Router()

const controller =  new UserController()
router.post('/register',controller.register);
router.post("/login",controller.login)
router.post("/logout",controller.logout);
router.get('/profile',userAuthMiddleware,controller.profile);

export default router