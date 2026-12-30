import { useState } from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import AddPhoto from './AddPhoto';
import { MdOutlineAddPhotoAlternate } from "react-icons/md";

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

export default function AddPhotoModal({ onPhotoCreated,icon }) {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    const handleSuccess = (createdPhoto) => {
        onPhotoCreated?.(createdPhoto);
        handleClose();
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleOpen}>
            <MdOutlineAddPhotoAlternate/> הוספת תמונה
            </Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="photo-modal-title"
            >
                <Box sx={style}>
                    <Typography id="photo-modal-title" variant="h6" component="h2" sx={{ mb: 2 }}>
                        תמונה חדשה
                    </Typography>
                    <Box>
                        <AddPhoto onSuccess={handleSuccess} onCancel={handleClose} />
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}