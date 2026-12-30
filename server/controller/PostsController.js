const Post=require('../models/PostsSchema.js')
const createNewPost=async(req,res)=>{
    const {title,body}=req.body
    if(!title)
        return res.status(400).json({message:"title is required"})
    const post=await Post.create({title,body})
    if(post)
        return res.status(201).json({message:"New post created"})
    else
        return res.status(400).json({message:"Invalid post data"})
}
const getAllPosts=async(req,res)=>{
    try{
        const posts=await Post.find().sort({id:1})
        res.json(posts)
    }catch(error){
        return res.status(400).json({message:"Error fetching posts"})
    }
}
const getPostById=async(req,res)=>{
    try{
        const post=await Post.findById(req.params.id)
        if(!post)
            return res.status(404).json({message:"Post not found"})
        res.json(post)
    }catch(error){
        return res.status(400).json({message:"Error fetching post"})
    }
}
const updatePost=async(req,res)=>{
    const {id,title,body}=req.body
    if(!id || !title)
        return res.status(400).json({message:"id and title are required"})
    try{
        const post=await Post.findById(id).exec()
        if(!post)
            return res.status(404).json({message:"Post not found"})
        post.title=title
        post.body=body
        const updatedPost=await post.save()
        res.json(`'${updatedPost.title}' updated`)
    }catch(error){
        return res.status(400).json({message:"Error updating post"})
    }
}

const deletePost=async(req,res)=>{
    try{
        const {id}=req.params
        const post=await Post.findById(id).exec()
        if(!post)
            return res.status(404).json({message:"Post not found"})
        const reply=`Post '${post.title}' ID ${post.id} deleted`
        await post.deleteOne()
        res.json(reply)
    }catch(error){
        return res.status(400).json({message:"Error deleting post"})
    }
}

module.exports={
    createNewPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
}