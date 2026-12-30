const Photo = require('../models/PhotosSchema.js')
const createNewPhoto = async (req, res) => {
    const { title, imageUrl } = req.body
    if (!title)
        return res.status(400).json({ message: "title and imageUrl are required" })
    const photo = await Photo.create({ title, imageUrl })
    if (photo)
        return res.status(201).json({ message: "New photo created" })
    else
        return res.status(400).json({ message: "Invalid photo data" })
}

const getAllPhotos = async (req, res) => {
    try {
        const photos = await Photo.find().sort({ id: 1 })
        res.json(photos)
    } catch (error) {
        return res.status(400).json({ message: "Error fetching photos" })
    }
}

const getPhotoById = async (req, res) => {
    try {
        const photo = await Photo.findById(req.params.id)
        if (!photo)
            return res.status(404).json({ message: "Photo not found" })
        res.json(photo)
    } catch (error) {
        return res.status(400).json({ message: "Error fetching photo" })
    }
}

const updatePhoto = async (req, res) => {
    const { id, title, imageUrl } = req.body
    if (!id || !title)
        return res.status(400).json({ message: "id and title are required" })
    try {
        const photo = await Photo.findById(id).exec()
        if (!photo)
            return res.status(404).json({ message: "Photo not found" })
        photo.title = title
        if (imageUrl !== undefined) photo.imageUrl = imageUrl
        const updatedPhoto = await photo.save()
        res.json(`'${updatedPhoto.title}' updated`)
        
    } catch (error) {
        console.error(error)
        return res.status(400).json({ message: "Error updating photo", error: error.message })
    }
}


const deletePhoto = async (req, res) => {
    try {
        const { id } = req.params
        const photo = await Photo.findById(id).exec()
        if (!photo)
            return res.status(404).json({ message: "Photo not found" })
        const reply = `Photo '${photo.title}' ID ${photo.id} deleted`
        await photo.deleteOne()
        res.json(reply)
    } catch (error) {
        console.log(error)
        return res.status(400).json({ message: "Error deleting photo" })
    }
}

module.exports = {
    createNewPhoto,
    getAllPhotos,
    getPhotoById,
    updatePhoto,
    deletePhoto
}
