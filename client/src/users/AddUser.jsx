import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const AddUser = ({onSuccess}) => {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [street, setStreet] = useState('')
  const [num, setnum] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [city, setCity] = useState('')
  const navigate = useNavigate()
  const submitform = async (e) => {
    e.preventDefault()
    try {
      const { data } = await Axios.post('http://localhost:7002/api/users', { name, username, phone, email,address: {street,num,neighborhood,city}})
      setName("")
      setUsername("")
      setEmail("")
      setPhone("")
      setStreet("")
      setnum("")
      setNeighborhood("")
      setCity("")
      if (onSuccess)
        onSuccess(data)
      else
        navigate('/users')
    }
    catch (error) {
      console.error('Error adding user:', error)
    }

  }
  return (
    <>
      <form className="add-form" onSubmit={submitform}>
        <input className="input" value={name}
          placeholder="Please add name"
          required={true}
          onChange={(e) => setName(e.target.value)} />
        <input className="input" value={username}
          placeholder="Please add username"
          required={true}
          onChange={(e) => setUsername(e.target.value)} />
        <input className="input" value={email}
          placeholder="Please add email"
          onChange={(e) => setEmail(e.target.value)} />
        <input className="input" value={phone}
          placeholder="Please add phone"
          onChange={(e) => setPhone(e.target.value)} />
        <h6>כתובת:</h6>
        <input className="input" value={street}
          placeholder="Please add street"
          onChange={(e) => setStreet(e.target.value)} />
        <input className="input" value={num}
          placeholder="Please add house number"
          onChange={(e) => setnum(e.target.value)} />
        <input className="input" value={neighborhood}
          placeholder="Please add neighborhood"
          onChange={(e) => setNeighborhood(e.target.value)} />
        <input className="input" value={city}
          placeholder="Please add city"
          onChange={(e) => setCity(e.target.value)} />
        <button className="submit-btn" disabled={!name.trim()&&!username.trim()} type="submit">send</button>
      </form>
    </>
  )
}

export default AddUser