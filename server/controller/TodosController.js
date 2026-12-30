const Todo = require('../models/TodosSchema.js');
const createNewTodo = async (req, res) => {
    const { title, tags } = req.body
    if (!title)
        return res.status(404).json({ message: "title is required" })
    const todo = await Todo.create({ title, tags })
    if (todo)
        return res.status(201).json({ message: "New todo created" })
    else
        return res.status(400).json({ message: "Invalid todo" })
}
const getAllTodos = async (req, res) => {
    try {
        const { completed } = req.query
        const filter = {}
        if (completed !== undefined)
            filter.completed = completed === 'true'

        const todos = await Todo.find(filter).sort({id:1});
        res.json(todos);
    } catch (error) {
        return res.status(400).json({ message: "Error fetching todos" })
    }
}
const getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(400).json({ message: "Todo not found" });
        }
        res.json(todo);
    } catch (error) {
        return res.status(400).json({ message: "Error fetching todo" })
    }
}

const updateTodo = async (req, res) => {
    const { id, title, completed, tags } = req.body
    if (!id || !title)
        return res.status(400).json({ message: "field are required" })
    try {
        const todo = await Todo.findById(id).exec()
        if (!todo)
            return res.status(400).json({ message: "todo not found" })
        todo.title = title
        todo.completed = completed
        todo.tags = tags
        const updatedTodo = await todo.save()
        res.json(`'${updatedTodo.title}' updated`)
    }
    catch (error) {
        return res.status(400).json({ message: "invalid id" })
    }
}

const updateTodoComplete = async (req, res) => {
    try {
        const { id } = req.params
        const todo = await Todo.findById(id).exec()
        if (!todo)
            return res.status(400).json({ message: "Todo not found" })
        todo.completed = !todo.completed
        const updatedTodo = await todo.save()
        res.json(`'${updatedTodo.title}' updated`)
    } catch (error) {
        return res.status(400).json({ message: "Error updating todo" })
    }
}

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params
        const todo = await Todo.findById(id).exec()
        if (!todo)
            return res.status(400).json({ message: "Todo not found" })
        const reply = `Todo '${todo.title}' ID ${todo.id} deleted`
        await todo.deleteOne()
        res.json(reply)
    } catch (error) {
        return res.status(400).json({ message: "Error deleting todo" })
    }
}



module.exports = {
    createNewTodo,
    getAllTodos,
    getTodoById,
    updateTodo,
    updateTodoComplete,
    deleteTodo
}