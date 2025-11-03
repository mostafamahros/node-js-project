import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import mongoose from 'mongoose';

import article from './models/article.js';

//--mongoose connection--
mongoose.connect('mongodb://127.0.0.1:27017/articles2025')
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ Connection error:", err));



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.set("view engine", "ejs"); //tells Express to use EJS as the template engine to render dynamic HTML views.


//app.use(express.urlencoded({ extended: true })); 

const port = 3000;

//articles endpoint
app.post("/articles",async(req,res)=>{
  const newArticle=new article();
  newArticle.title=req.body.title;
  newArticle.body=req.body.body;
  newArticle.numberOfLikes=req.body.numberOfLikes;
  await newArticle.save();
  res.json(newArticle);
})
app.get("/articles",async(req,res)=>{
  const allArticles=await article.find();
  res.json(allArticles);
});
app.delete("/articles/:id",async(req,res)=>{
const articleId=req.params.id;
const deletedArticle = await article.findByIdAndDelete(articleId);
res.json(deletedArticle);
}); 
app.put("/articles/:id",async(req,res)=>{
  const articleId=req.params.id;
  const title="marmr";
 const newUpdate=await article.findByIdAndUpdate(articleId,{title:title},{new:true});
  res.json(newUpdate);

})
// get all articles and render them using EJS
app.get("/show-articles",async(req,res)=>{
  try{
    const allArticles=await article.find();
    res.render("articles",{articles:allArticles});
    return
  }
  catch (err){
    res.status(500).send("Server Error");
  }
  
})
//--listen--
app.listen(port, () => {
  console.log(`i am listening on port ${port}`);
}   );