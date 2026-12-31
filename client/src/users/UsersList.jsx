import UserView from './UserView'
import { useEffect, useState } from 'react'
import Axios from 'axios'
import AddUserModal from './AddUserModal'
import { demoUsers } from '../demoData'
const UsersList = () => {
    const [users, setUsers] = useState([])
    const [select, setSelect] = useState("all")
    const [search, setSearch] = useState("")
    const [num, setNum] = useState(null)
    const fetchUsers = async () => {
        try {
            const { data } = await Axios.get('http://localhost:7002/api/users')
            setUsers(data)
            setNum(data.length)

        }
        catch (err) {
            console.error('Error fetching users:', err)
            setUsers(demoUsers)
            setNum(demoUsers.length)
        }
    }
    useEffect(() => {
        fetchUsers()
    }, [])
    if (users.length === 0)
        return <>
            <AddUserModal onUserCreated={fetchUsers} />
            <div className="toolbar">
                <select value={select} onChange={(e) => setSelect(e.target.value)}>
                    <option value={'all'}>הכל</option>
                    <option value={'name'}>שם</option>
                    <option value={'username'}>שם משתמש</option>
                    <option value={'email'}>מייל</option>
                    <option value={'phone'}>טלפון</option>
                </select>
            </div>
            <h1>loading...</h1>
        </>
    return (<>
        <AddUserModal onUserCreated={fetchUsers} />
        <div className="toolbar">
            <select value={select} onChange={(e) => setSelect(e.target.value)}>
                <option value={'all'}>הכל</option>
                <option value={'name'}>שם</option>
                <option value={'username'}>שם משתמש</option>
                <option value={'email'}>מייל</option>
                <option value={'phone'}>טלפון</option>
            </select>
            <input type="number" min="0" max={users.length + 1} value={num ?? users.length} onChange={(e) => {
                const val = e.target.value
                setNum(val === '' ? '' : val)
            }}
            />
            {select != "all" && (<input className='' placeholder={`סינון לפי ${select}`} value={search} onChange={(e) => { setSearch(e.target.value) }}></input>)}
        </div>
        {users.filter(user => select === 'all' || user[select]?.includes(search)).slice(0, num === '' ? users.length : (num ?? users.length)).map((user) =>
            <UserView fetchUsers={fetchUsers} key={user._id} user={user} />
        )}


    </>
    )
}

export default UsersList