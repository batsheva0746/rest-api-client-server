import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const UpdatePost = ({onSuccess, post }) => {
    const [title, setTitle] = useState(post.title)
    const [body, setBody] = useState(post.body)
    const navigate = useNavigate()
    const submitform = async (e) => {
        e.preventDefault()
        try {
            const { data } = await Axios.put('http://localhost:7002/api/posts', { id: post._id, title,body })

            setTitle("")
            if (onSuccess)
                onSuccess(data)
            else
                navigate('/posts')
            console.log(data)
        }
        catch (error) {
            console.error('Error adding post:', error)
        }
    }

    return (
        <>
            <form className="add-post-form" onSubmit={submitform}>

                <input className="post-input" value={title}
                    placeholder="Please add title"
                    required={true}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input className="post-input" value={body}
                    placeholder="Please add body"
                    onChange={(e) => setBody(e.target.value)}
                />

                <button className="submit-btn" disabled={!title} type="submit">send</button>
            </form>
        </>
    )
}
export default UpdatePost