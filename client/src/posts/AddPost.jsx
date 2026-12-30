import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const AddPost = ({ onSuccess }) => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const navigate = useNavigate()
  const submitform = async (e) => {
    e.preventDefault()
    try {
      const { data } = await Axios.post('http://localhost:7002/api/posts', { title ,body})
      if(onSuccess)
        onSuccess(data)
      else
        navigate('/posts')

      setTitle("")
      setBody("")
      

    }
    catch (error) {
      console.error('Error adding post:', error)
    }

  }
  return (
    <>
      <form className="add-form" onSubmit={submitform}>
        <input className="input" value={title}
          placeholder="Please add title"
          required={true}
          onChange={(e) => setTitle(e.target.value)} />
        <input className="input" value={body}
          placeholder="Please add body"
          onChange={(e) => setBody(e.target.value)} />
        <button className="submit-btn" disabled={!title} type="submit">send</button>
      </form>
    </>
  )
}

export default AddPost