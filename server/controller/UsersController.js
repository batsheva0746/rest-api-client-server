const User=require('../models/UsersSchema.js')
const createNewUser=async(req,res)=>{
    const {name,username,email,address,phone}=req.body
    if(!name)
        return res.status(400).json({message:"username and name are required"})
    const user=await User.create({name,username,email,address,phone})
    if(user)
        return res.status(201).json({message:"New user created"})
    else
        return res.status(400).json({message:"Invalid user data"})
}
const getAllUsers=async(req,res)=>{
    try{
        const users=await User.find().sort({id:1})
        res.json(users)
    }catch(error){
        return res.status(400).json({message:"Error fetching users"})
    }
}
const getUserById=async(req,res)=>{
    try{
        const user=await User.findById(req.params.id)
        if(user)
            res.json(user)
        else
            res.status(404).json({message:"User not found"})
    }catch(error){
        return res.status(400).json({message:"Error fetching user"})
    }
}
const updateUser=async(req,res)=>{
    const {id,name,username,email,address,phone}=req.body
    if(!id || !name)
        return res.status(400).json({message:"id, name and username are required"}) 
    try{
        const user=await User.findById(id).exec()
        if(!user)
            return res.status(404).json({message:"User not found"})
        user.name=name
        user.username=username
        user.email=email
        user.address=address
        user.phone=phone
        const updatedUser=await user.save()
        res.json(`'${updatedUser.username}' updated`)
    }catch(error){
        return res.status(400).json({message:"Error updating user"})
    }
}
const deleteUser=async(req,res)=>{
    try{
        const {id}=req.params
        const user=await User.findById(id).exec()
        if(!user)
            return res.status(404).json({message:"User not found"})
        const reply=`User '${user.username}' ID ${user.id} deleted`
        await user.deleteOne()
        res.json(reply)
    }catch(error){
        return res.status(400).json({message:"Error deleting user",error})
    }
}

module.exports={
    createNewUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}