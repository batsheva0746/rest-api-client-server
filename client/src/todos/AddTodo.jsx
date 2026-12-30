import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const AddTodo = ({onSuccess}) => {
  const [title, setTitle] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const navigate = useNavigate()
  const submitform = async (e) => {
    e.preventDefault()
    try {
      const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
      const { data } = await Axios.post('http://localhost:7002/api/todos', { title, tags })
      setTitle("")
      setTagsInput("")
      if(onSuccess)
        onSuccess(data)
      else
        navigate('/todos')
      // console.log(data)
    }
    catch (error) {
      console.error('Error adding todo:', error)
    }
  }
  return (
    <>
      <form className="add-form" onSubmit={submitform}>
        <input className="input" value={title}
          placeholder="Please add title"
          required={true}
          onChange={(e) => setTitle(e.target.value)} />
        <input className="input" value={tagsInput}
          placeholder="Please add tags whis ,"
          onChange={(e) => setTagsInput(e.target.value)} />

        <button className="submit-btn" disabled={!title} type="submit">send</button>
      </form>
    </>
  )
}

export default AddTodo