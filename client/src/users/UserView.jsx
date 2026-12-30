import Axios from 'axios';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import { MdDelete, MdPhone } from 'react-icons/md';
import UpdateUserModel from './UpdateUserModel';

const rowSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    unicodeBidi: 'plaintext',
};

const BasicCard = ({ user, onDelete, fetchUsers }) => (
    <Card sx={{ minWidth: 275, borderRadius: 2 }}>
        <CardContent>
            <Typography
                gutterBottom
                sx={{ color: 'text.secondary', fontSize: 13, unicodeBidi: 'plaintext' }}
            >
                {user.createdAt}
            </Typography>

            <Typography
                variant="h5"
                component="div"
                sx={{ fontWeight: 600, mb: 0.5, unicodeBidi: 'plaintext' }}
            >
                {user.name}
            </Typography>

            <Typography
                variant="body2"
                sx={{ color: 'text.secondary', mb: 2, unicodeBidi: 'plaintext' }}
            >
                {user.username}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={rowSx}>
                    <ContactMailIcon fontSize="small" sx={{ color: 'text.secondary', flexShrink: 0 }} />
                    <Typography variant="body2" component="span">
                        {user.email}
                    </Typography>
                </Box>

                <Box sx={rowSx}>
                    <MdPhone size={18} style={{ flexShrink: 0 }} />
                    <Typography variant="body2" component="span">
                        {user.phone}
                    </Typography>
                </Box>
            </Box>
        </CardContent>

        <CardActions sx={{ px: 2, pb: 1.5, gap: 1 }}>
            <UpdateUserModel user={user} onUserUpdated={fetchUsers} />
            <button type="button" onClick={onDelete} className="delete-btn" aria-label="מחיקת משתמש">
                <MdDelete />
            </button>
        </CardActions>
    </Card>
);

const UserItem = ({ user, fetchUsers }) => {
    const handleDelete = async () => {
        try {
            await Axios.delete(`http://localhost:7002/api/users/${user._id}`);
            fetchUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    return <BasicCard user={user} onDelete={handleDelete} fetchUsers={fetchUsers} />;
};

export default UserItem;
