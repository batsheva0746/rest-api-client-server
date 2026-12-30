import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Axios from 'axios'
const UpdateUser = ({ user, onSuccess }) => {
    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)
    const [phone, setPhone] = useState(user.phone)
    const [username, setUserName] = useState(user.username)
    const [street, setStreet] = useState('')
    const [num, setnum] = useState('')
    const [neighborhood, setNeighborhood] = useState('')
    const [city, setCity] = useState('')

    const navigate = useNavigate()
    const submitform = async (e) => {
        e.preventDefault()
        try {
            const { data } = await Axios.put('http://localhost:7002/api/users', { id: user._id,name, username, phone, email,address: {street,num,neighborhood,city}})

            if (onSuccess)
                onSuccess(data)
            else
                navigate('/user')
            console.log(data)
        }
        catch (error) {
            console.error('Error adding user:', error)
        }
    }

    return (
        <>
            <form className="add-user-form" onSubmit={submitform}>

                <input className="user-input" value={name}
                    placeholder="Please add name"
                    required={true}
                    onChange={(e) => setName(e.target.value)}
                />

                <input className="user-input" value={username}
                    placeholder="Please add username"
                    required={true}
                    onChange={(e) => setUserName(e.target.value)}
                />

                <input className="user-input" value={email}
                    placeholder="Please add email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input className="user-input" value={phone}
                    placeholder="Please add phone"
                    onChange={(e) => setPhone(e.target.value)}
                />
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
                <button className="submit-btn" disabled={!name && !username.trim()} type="submit">send</button>
            </form>
        </>
    )
}
export default UpdateUser