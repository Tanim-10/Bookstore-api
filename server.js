require('dotenv').config()

const connectToDB = require('./database/db')
const express = require('express');
const app = express()
const PORT = process.env.PORT || 3000;
const bookRoutes = require('./routes/book-routes')

//connect to database
connectToDB()

//middlewares -> express.json()
app.use(express.json()) // to parse json request body

//routes
app.use('/api/books', bookRoutes)

app.listen(PORT, () => {
    console.log(`Server is now running on Port ${PORT}`);
})