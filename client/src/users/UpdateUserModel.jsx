import { useState } from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import { MdCreate } from "react-icons/md";
import UpdateUser from './UpdateUser';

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

export default function UpdateUserModal({ user,onUserUpdated }) {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    const handleSuccess = (UserUpdated) => {
        onUserUpdated?.(UserUpdated);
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
                aria-labelledby="user-modal-name"
            >
                <Box sx={style}>
                    <Typography id="user-modal-name" variant="h6" component="h2" sx={{ mb: 2 }}>
                       עדכון משתמש
                    </Typography>
                    <Box>
                        <UpdateUser onSuccess={handleSuccess} user={user}/>
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}