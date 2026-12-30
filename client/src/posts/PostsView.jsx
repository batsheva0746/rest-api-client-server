import Axios from 'axios';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { MdDelete } from 'react-icons/md';
import UpdatePostModel from './UpdatePostModel';
import Checkbox from '@mui/material/Checkbox';

const rowSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    unicodeBidi: 'plaintext',
};

const BasicCard = ({ post, onDelete, fetchPosts,onComplete  }) => (
    <Card sx={{ minWidth: 275, borderRadius: 2 }}>
        <CardContent>
            <Typography
                gutterBottom
                sx={{ color: 'text.secondary', fontSize: 13, unicodeBidi: 'plaintext' }}
            >
                {post.createdAt}
            </Typography>

            <Typography
                variant="h5"
                component="div"
                sx={{ fontWeight: 600, mb: 0.5, unicodeBidi: 'plaintext' }}
            >
                {post.title}
            </Typography>

            <Typography
                variant="body2"
                sx={{ color: 'text.secondary', mb: 2, unicodeBidi: 'plaintext' }}
            >
                {post.body}
            </Typography>
        </CardContent>

        <CardActions sx={{ px: 2, pb: 1.5, gap: 1 }}>
            <UpdatePostModel post={post} onPostUpdated={fetchPosts} />
            <button type="button" onClick={onDelete} className="delete-btn" aria-label="מחיקת משימה">
                <MdDelete />
            </button>
        </CardActions>
    </Card>
);

const PostItem = ({ post, fetchPosts }) => {
    const handleDelete = async () => {
        try {
            const { data: responseData } = await Axios.delete(`http://localhost:7002/api/posts/${post._id}`)
            fetchPosts()
        } catch (error) {
            console.error("Error deleting post:", error)
        }
    }

    return <BasicCard post={post} onDelete={handleDelete} fetchPosts={fetchPosts} />;
};

export default PostItem;
