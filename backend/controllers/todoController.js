const todoModel = require('../models/todoModel')

const createTodo = async (req, res, next) =>{
    try{
        const { text } = req.body
        if(!text || !text.trim()) return res.status(400).json({ message: "text must be given" }) 
        const todo = await todoModel.createTodo(text.trim())
        if(!todo) return res.status(500).json({ message: "server error" })
        res.status(201).json({ todo })
    } catch(err){
        next(err)
    }
}

const getTodo = async (req, res, next) =>{
    try{
        const todos = await todoModel.getAllTodo()
        if(!todos || todos.length === 0) return res.status(200).json({ message: "no todos present" })
        res.status(200).json({ todos })
    } catch(err){
        next(err)
    }
}

const deleteTodo = async (req, res, next) =>{
    try{
        const { id } = req.body
        if(!id) return res.status(400).json({ message: "id must be given" })
        const deletedTodo = await todoModel.deleteTodo(id)
        if(!deletedTodo) return res.status(400).json({ message: "todo of that id doesn't exist" })
        res.status(200).json({ deletedTodo })
    } catch(err){
        next(err)
    }
}

module.exports = {
    createTodo,
    getTodo,
    deleteTodo
}