import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './common/Layout'
import TodosList from './todos/TodosList'
import AddTodo from './todos/AddTodo'
import UsersList from './users/UsersList'
import PostsList from './posts/PostsList'
import PhotosList from './photos/PhotosList'
import AddPhoto from './photos/AddPhoto'
import homeImg from './1.png'

function App() {
  return (
    <div className="App">
      <Router basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <>
                  <h1 className="homeTitle">פרויקט REST API - יישום שרת לקוח</h1>
                  <img className="homeImg" src={homeImg} alt="תמונה" />
                </>
              }
            />
            <Route path="/users" element={<UsersList />} />
            <Route path="/todos" element={<TodosList />} />
            <Route path="/posts" element={<PostsList />} />
            <Route path="/photos" element={<PhotosList />} />
            <Route path="/photos/add" element={<AddPhoto />} />
          </Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App