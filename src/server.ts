import express from "express"
import { connectMongo } from "./config/mongoDB.js";
import adminRoutes from "./routes/admin.routes.js"
import userRoutes from "./routes/user.routes.js"
import cookieParser from "cookie-parser";
import "./workers/user.worker.js";


const app  = express()
app.use(express.json())
app.use(cookieParser())
connectMongo();

app.use('/api/v1/admin',adminRoutes)
app.use('/api/v1/user',userRoutes)

app.listen(3000,()=>{
    console.log("running");
})
