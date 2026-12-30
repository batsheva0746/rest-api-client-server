import { useState } from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import { MdCreate } from "react-icons/md";
import UpdatePhoto from './UpdatePhoto';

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

export default function UpdatePhotoModal({ photo,fetchPhotos }) {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    const handleSuccess = (PhotoUpdated) => {
        fetchPhotos?.(PhotoUpdated);
        handleClose();
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleOpen}>
                <MdCreate />        
            </Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="photo-modal-title"
            >
                <Box sx={style}>
                    <Typography id="todo-modal-photo" variant="h6" component="h2" sx={{ mb: 2 }}>
                       עדכון תמונה
                    </Typography>
                    <Box>
                        <UpdatePhoto onSuccess={handleSuccess} photo={photo}/>
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}