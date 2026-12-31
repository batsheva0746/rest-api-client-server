import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { MdDelete } from 'react-icons/md';
import Axios from 'axios';
import UpdatePhotoModel from './UpdatePhotoModel';

export default function TitlebarImageList({ photos, fetchPhotos }) {
    const handleDelete = async (photoId) => {
        try {
            await Axios.delete(`http://localhost:7002/api/photos/${photoId}`);
            fetchPhotos();
        } catch (error) {
            console.error('Error deleting photo:', error);
        }
    };

    return (
        <ImageList cols={3} gap={12} sx={{ width: '100%', maxWidth: 960, overflow: 'visible' }}>
            {photos.map((item) => (
                <ImageListItem key={item._id}>
                    <img
                        // src={`http://localhost:7002${item.imageUrl}`}
                        src={item.imageUrl?.startsWith('/') && !item.imageUrl.startsWith(import.meta.env.BASE_URL) ? `http://localhost:7002${item.imageUrl}` : item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                    />
                    <ImageListItemBar
                        title={item.title}
                        actionIcon={
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <UpdatePhotoModel photo={item} fetchPhotos={fetchPhotos} />
                                <IconButton
                                    sx={{ color: 'rgba(255, 255, 255, 0.75)' }}
                                    aria-label={`delete ${item.title}`}
                                    onClick={() => handleDelete(item._id)}
                                >
                                    <MdDelete />
                                </IconButton>
                            </Box>
                        }
                    />
                </ImageListItem>
            ))}
        </ImageList>
    );
}
