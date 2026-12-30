const dotenv = require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/dbConn');
const { default: mongoose } = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 7777;
connectDB();


mongoose.connection.once('open',()=>{
     console.log("Connected to MongoDB");
     app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    }           
)})

mongoose.connection.on('error',(err)=>{
    console.log(err)
})
app.use(cors());
app.use(express.json());
app.use('/api/todos', require('./routes/TodosRoute'));
app.use('/api/users', require('./routes/UsersRoute'));
app.use('/api/posts', require('./routes/PostsRoute'));
app.use('/api/photos', require('./routes/PhotosRoute'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send('Hello World');
});
