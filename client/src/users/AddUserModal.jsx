import { useState } from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import AddUser from './AddUser';
import { MdPersonAddAlt } from "react-icons/md";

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

export default function AddUserModal({ onUserCreated }) {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    const handleSuccess = (createdUser) => {
        onUserCreated?.(createdUser);
        handleClose();
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleOpen}>
               <MdPersonAddAlt/> הוספת משתמש
            </Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="user-modal-title"
            >
                <Box sx={style}>
                    <Typography id="user-modal-title" variant="h6" component="h2" sx={{ mb: 2 }}>
                        משתמש חדש
                    </Typography>
                    <Box>
                        <AddUser onSuccess={handleSuccess} onCancel={handleClose} />
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}