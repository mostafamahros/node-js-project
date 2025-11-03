import mongoose from "mongoose";
const articleSchema=new mongoose.Schema({
    title:String,
    body:String,
    numberOfLikes:Number

});
//model(name of collection,schema)
const article=mongoose.model("article",articleSchema);
export default article;