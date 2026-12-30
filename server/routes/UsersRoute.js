const express=require('express')
const router=express.Router()
const userController=require('../controller/UsersController.js')

router.get("/",userController.getAllUsers)
router.get("/:id",userController.getUserById)
router.post("/",userController.createNewUser)
router.delete("/:id",userController.deleteUser)
router.put("/",userController.updateUser)
router.put("/:id",userController.updateUser)

module.exports=router