const express=require('express');
const router=express.Router();
const postsController=require('../controller/PostsController.js')

router.get("/",postsController.getAllPosts)
router.get("/:id",postsController.getPostById)
router.post("/",postsController.createNewPost)
router.delete("/:id",postsController.deletePost)
router.put("/",postsController.updatePost)

module.exports=router