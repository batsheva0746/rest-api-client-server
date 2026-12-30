import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const UpdatePhoto = ({onSuccess, photo }) => {
    const [title, setTitle] = useState(photo.title)
    const [imageUrl, setImageUrl] = useState(photo.imageUrl)
    const navigate = useNavigate()
    const submitform = async (e) => {
        e.preventDefault()
        try {
            const { data } = await Axios.put('http://localhost:7002/api/photos', { id: photo._id, title, imageUrl })

            if (onSuccess)
                onSuccess(data)
            else
                navigate('/photos')
        }
        catch (error) {
            console.error(error.response?.data || error);

            console.error('Error adding photo:', error)
        }
    }

    return (
        <>
            <form className="update-photo-form" onSubmit={submitform}>

                <input className="photo-input" value={title}
                    required={true}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input className="photo-input" value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                />

                <button className="submit-btn" disabled={!title} type="submit">send</button>
            </form>
        </>
    )
}
export default UpdatePhoto