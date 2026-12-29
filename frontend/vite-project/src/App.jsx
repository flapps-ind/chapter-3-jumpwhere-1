import React, { useRef, useState, useEffect } from 'react'
import Todo from './components/TodoTemp'

const App = () => {

  const [todos, setTodos] = useState([])
  const inputRef = useRef(null)

  useEffect(() => {
    getTodo()
  }, [])

  const handleSubmit = (e) =>{
    e.preventDefault()
    const text = inputRef.current.value
    console.log(text)
    createTodo(text)
  }

  const createTodo = async (text) =>{
    try{
      const response = await fetch('http://localhost:3000/api/todos/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({text: text})
      })
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      inputRef.current.value = ''
      getTodo()
    } catch(err){
      console.log(err)
    }
    
  }

  const getTodo = async () =>{
    try{
      const response = await fetch('http://localhost:3000/api/todos/')
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
      const result = await response.json()
      setTodos(result.todos || [])
    }catch(err){
      console.log(err)
    }
  }

  const deleteTodo = async (id) =>{
    try{
      const response = await fetch('http://localhost:3000/api/todos/', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({id: id})
      })
      if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      setTodos((prev) => prev.filter((item) => item.id !== id))
    } catch(err){
      console.log(err)
    }
  }

  return (
    <div className='min-h-screen bg-slate-900 flex items-center justify-center'>
      <div className='bg-white w-md min-h-[550px] rounded-3xl'>
        {/* heading */}
        <div className='flex items-center ml-5 mt-5 gap-3'>
          <img src="/todo_icon.png" alt="logo" className='w-8'/>
          <h1 className='font-sans font-bold'>Study Tracker</h1>
        </div>

        {/* input section */}
        <div className='flex items-center justify-center'>
          <form onSubmit={ handleSubmit }>
            <input
              ref={ inputRef }
              type="text" 
              placeholder='Enter task' 
              className='border-2 rounded-l-full pl-5 py-3 ml-5 mt-5 w-75 border-r-0' 
              required
            />
            <button 
              className='border-2 px-5 py-3 mr-5 mt-5 rounded-r-full border-l-0 cursor-pointer bg-orange-400 font-bold'
            > 
              Add +
            </button>
          </form>
        </div>

        {/* todo List */}
        <div className='flex items-center justify-center flex-col'>
          {todos.map((item) => (
            <Todo
              key= {item.id}
              id = {item.id}
              text = {item.text}
              isComplete = {item.isComplete}
              deleteTodo = {deleteTodo}
            />
          ))}
        </div>
      
          
       

      </div>
    </div>
  )
}

export default App
