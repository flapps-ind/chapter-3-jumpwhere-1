require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/todoRoute')
const errorHandler = require('./middleware/errorHandler')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api/todos/', router)

app.use((req, res) =>{
    res.status(404).json({
        message: "Route not found"
    })
})
app.use(errorHandler)

app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`)
})