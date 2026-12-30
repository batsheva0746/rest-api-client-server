import { useState } from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import AddPost from './AddPost';
import { MdPlaylistAdd } from "react-icons/md";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

export default function AddPostModal({ onPostCreated }) {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    const handleSuccess = (createdPost) => {
        onPostCreated?.(createdPost);
        handleClose();
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleOpen}>
               <MdPlaylistAdd/> הוספת פוסט
            </Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="post-modal-title"
            >
                <Box sx={style}>
                    <Typography id="post-modal-title" variant="h6" component="h2" sx={{ mb: 2 }}>
                        פוסט חדש
                    </Typography>
                    <Box>
                        <AddPost onSuccess={handleSuccess} onCancel={handleClose} />
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}