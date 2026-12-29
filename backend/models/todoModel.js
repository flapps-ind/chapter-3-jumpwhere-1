let todoList = []

const createTodo = (text)=>{
    return {
        id: Date.now(),
        text: text,
        isComplete: false
    }
}

const getAllTodo = ()=>{
    return todoList
}

const deleteTodo = (id)=>{
    return todoList = todoList.filter(todo => todo.id !== id)
}

module.exports = {
    createTodo,
    getAllTodo,
    deleteTodo
}