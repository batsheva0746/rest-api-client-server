import { NavLink } from 'react-router-dom'


const Navigate = () => {
  return (
    <>
      <NavLink className="nav-link" to="/">Home Page</NavLink>
      <NavLink className="nav-link" to="/users">Users</NavLink>
      <NavLink className="nav-link" to="/todos">Todos</NavLink>
      <NavLink className="nav-link" to="/posts">Posts</NavLink>
      <NavLink className="nav-link" to="/photos">Photos</NavLink>
    </>
  )
}

export default Navigate