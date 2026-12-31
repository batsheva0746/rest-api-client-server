import { useEffect } from 'react'
import { useState } from 'react'
import AddPostModel from './AddPostModal'
import Axios from 'axios'
import PostsView from './PostsView'
import { MdPlaylistAdd } from "react-icons/md";
import { demoPosts } from '../demoData';


const PostsList = () => {
    const [posts, setPosts] = useState([])
    const [search, setSearch] = useState("")
    const fetchPosts = async () => {
        try {
            const { data } = await Axios.get('http://localhost:7002/api/posts')
            setPosts(data)
        }
        catch (err) {
            console.error('Error fetching posts:', err)
            setPosts(demoPosts)
        }

    }
    useEffect(() => {
        fetchPosts()
    }, [])
    if (posts.length === 0)
        return <>
            <AddPostModel onPostCreated={fetchPosts} />
            <h1>loading...</h1>
        </>
    return (<>
        <AddPostModel onPostCreated={fetchPosts} />
        <div className="toolbar">
            <input className='' placeholder='לסינון לפי טקסט' value={search} onChange={(e) => { setSearch(e.target.value) }}></input>
        </div>
        {posts.filter(todo => todo.title.includes(search)).map((post, index) =>
            <PostsView fetchPosts={fetchPosts} key={index} post={post} />
        )}

    </>
    )
}

export default PostsList