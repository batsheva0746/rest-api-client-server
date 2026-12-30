import Axios from 'axios';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { MdDelete } from 'react-icons/md';
import UpdateTodoModel from './UpdateTodoModel';
import Checkbox from '@mui/material/Checkbox';

const rowSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    unicodeBidi: 'plaintext',
};

const BasicCard = ({ todo, onDelete, fetchTodos,onComplete  }) => (
    <Card sx={{ minWidth: 275, borderRadius: 2 }}>
        <CardContent>
            <Typography
                gutterBottom
                sx={{ color: 'text.secondary', fontSize: 13, unicodeBidi: 'plaintext' }}
            >
                {todo.createdAt}
            </Typography>

            <Typography
                variant="h5"
                component="div"
                sx={{ fontWeight: 600, mb: 0.5, unicodeBidi: 'plaintext' }}
            >
                {todo.title}
            </Typography>

            <Typography
                variant="body2"
                sx={{ color: 'text.secondary', mb: 2, unicodeBidi: 'plaintext' }}
            >
                {todo.tags.map(tag=>tag+" ")}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={rowSx}>
                    <Typography variant="body2" component="span">
                        {todo.completed}
                    </Typography>
                </Box>
            </Box>
        </CardContent>

        <CardActions sx={{ px: 2, pb: 1.5, gap: 1 }}>
            <Checkbox checked={todo.completed} onChange={onComplete}/>
            <UpdateTodoModel todo={todo} onTodoUpdated={fetchTodos} />
            <button type="button" onClick={onDelete} className="delete-btn" aria-label="מחיקת משימה">
                <MdDelete />
            </button>
        </CardActions>
    </Card>
);

const TodoItem = ({ todo, fetchTodos }) => {
    const handleDelete = async () => {
        try {
            const { data: responseData } = await Axios.delete(`http://localhost:7002/api/todos/${todo._id}`)
            fetchTodos()
        } catch (error) {
            console.error("Error deleting todo:", error)
        }
    }

    const handleComplete = async () => {
        try {
            const { data: responseData } = await Axios.put(`http://localhost:7002/api/todos/${todo._id}`, {
                completed: !todo.completed
            })
            fetchTodos()
        } catch (error) {
            console.error("Error updating todo:", error)
        }
    }

    return <BasicCard todo={todo} onDelete={handleDelete} fetchTodos={fetchTodos} onComplete={handleComplete} />;
};

export default TodoItem;
