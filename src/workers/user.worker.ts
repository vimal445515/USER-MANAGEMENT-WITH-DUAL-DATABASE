import { Worker } from "bullmq";
import { mongoUser } from "../modles/user.model.js";

const worker = new Worker("user-sync-queue",async (job)=>{
    const data = job.data;
    if(job.name=== "sync-user"){
        console.log("worker is working")
        await mongoUser.create({
            postgresId:data.id,
            email:data.email,
            name:data.name,
            role:data.role,
            isActive:data.isActive,
            createdAt:data.createdAt
        })
    }

    if(job.name === 'update-user'){
        await mongoUser.updateOne({postgresId:data.id},{isActive:data.isActive})
    }
},{connection:{host:"127.0.0.1",port:6379}})

console.log("worker is running...");