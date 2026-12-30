import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const AddPhoto = ({ onSuccess }) => {
  const [title, setTitle] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const navigate = useNavigate()
  const submitform = async (e) => {
    e.preventDefault()
    try {
      const { data } = await Axios.post('http://localhost:7002/api/photos', { title, imageUrl })
      setTitle("")
      setImageUrl("")
      if (onSuccess)
        onSuccess(data)
      else
        navigate('/photos')
    }
    catch (error) {
      console.error('Error adding photo:', error)
    }
  }
  return (
    <>
      <form className="add-form" onSubmit={submitform}>
        <input className="input" value={title}
          placeholder="Please add title"
          required={true}
          onChange={(e) => setTitle(e.target.value)} />
          <input className="input" value={imageUrl}
          placeholder="Please add image-url"
          onChange={(e) => setImageUrl(e.target.value)} />
        <button className="submit-btn" disabled={!title.trim()} type="submit">send</button>
      </form>
    </>
  )
}

export default AddPhoto