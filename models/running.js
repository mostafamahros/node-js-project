import mongoose from "mongoose";
const runningSchema=new mongoose.Schema({
    name:String,
    age:Number
})
const user =mongoose.model("user",runningSchema);   
export default user;