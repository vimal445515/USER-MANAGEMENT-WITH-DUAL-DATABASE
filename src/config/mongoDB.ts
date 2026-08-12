import { connect } from "mongoose";

export const connectMongo = async ()=>{
    await connect("mongodb://user:123@localhost:27017/user-management?authSource=user-management");
    console.log("mongo connected")
}