const express=require('express');
const router=express.Router();
const photosController=require('../controller/PhotosController.js')

router.get("/",photosController.getAllPhotos)
router.get("/:id",photosController.getPhotoById)
router.post("/",photosController.createNewPhoto)
router.delete("/:id",photosController.deletePhoto)
router.put("/",photosController.updatePhoto)
router.put("/:id",photosController.updatePhoto)

module.exports=router