import React from 'react'

const App = () => {
  return (
    <div className='min-h-screen bg-slate-900 flex items-center justify-center'>
      <div className='bg-white w-md min-h-[550px] rounded-3xl'>
        {/* heading */}
        <div className='flex items-center ml-5 mt-5 gap-3'>
          <img src="/todo_icon.png" alt="logo" className='w-8'/>
          <h1 className='font-sans font-bold'>Study Tracker</h1>
        </div>

        {/* input section */}
        <div>
          <form>
            <input type="text" placeholder='Enter task' className='border-2 rounded-l-full pl-5 py-3 ml-5 mt-5 w-75 border-r-0' required/>
            <button className='border-2 px-5 py-3 mr-5 mt-5 rounded-r-full border-l-0 cursor-pointer bg-orange-400 font-bold'> Add +</button>
          </form>
        </div>

        {/* todo List */}
        <div>
          
        </div>
      
          
       

      </div>
    </div>
  )
}

export default App
