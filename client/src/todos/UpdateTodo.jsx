import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const UpdateTodo = ({onSuccess, todo }) => {
    const [title, setTitle] = useState(todo.title)
    const t = todo.tags.join(',')
    const [tagsInput, setTagsInput] = useState(t)
    const navigate = useNavigate()
    const submitform = async (e) => {
        e.preventDefault()
        try {
            const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
            const { data } = await Axios.put('http://localhost:7002/api/todos', { id: todo._id, title, tags })

            setTitle("")
            setTagsInput("")
            if (onSuccess)
                onSuccess(data)
            else
                navigate('/todos')
            console.log(data)
        }
        catch (error) {
            console.error('Error adding todo:', error)
        }
    }

    return (
        <>
            <form className="add-todo-form" onSubmit={submitform}>

                <input className="todo-input" value={title}
                    placeholder="Please add title"
                    required={true}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input className="todo-input" value={tagsInput}
                    placeholder="Please add tags whis ,"
                    onChange={(e) => setTagsInput(e.target.value)}
                />
                
                <button className="submit-btn" disabled={!title} type="submit">send</button>
            </form>
        </>
    )
}
export default UpdateTodo