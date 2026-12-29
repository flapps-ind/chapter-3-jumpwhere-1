let todoList = []

const createTodo = (text)=>{
    const newTodo = {
        id: Date.now(),
        text: text,
        isComplete: false
    }
    todoList.push(newTodo)
    return newTodo
}

const getAllTodo = ()=>{
    return todoList
}

const deleteTodo = (id)=>{
    const deletedTodo = todoList.find(todo => todo.id === id)
    todoList = todoList.filter(todo => todo.id !== id)
    return deletedTodo
}

module.exports = {
    createTodo,
    getAllTodo,
    deleteTodo
}