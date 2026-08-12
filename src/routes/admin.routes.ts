import express from "express"
import { adminAuthMiddleware } from "../middlewares/admin.middleware.js"
import { AdminController } from "../controllers/admin.controller.js"

const router = express.Router()
const controller = new AdminController()
router.post("/login",controller.login);
router.post('/logout',controller.logout)
router.get("/users",adminAuthMiddleware,controller.getUsers)
router.get("/user/:id",adminAuthMiddleware,controller.getUser)
router.patch('/user/:id/status',adminAuthMiddleware,controller.changeUserStatus)
export default router