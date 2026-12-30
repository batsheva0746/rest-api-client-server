const express = require('express');
const router = express.Router();
const todoController= require('../controller/TodosController.js')

router.get("/",todoController.getAllTodos)
router.get("/:id",todoController.getTodoById)
router.post("/",todoController.createNewTodo)
router.delete("/:id",todoController.deleteTodo)
router.put("/",todoController.updateTodo)
router.put("/:id",todoController.updateTodoComplete)

module.exports= router;