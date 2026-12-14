import express from 'express'
import colors from 'colors'
import dotenv from 'dotenv'
import {errorHandler} from './middleware/errorMiddleware.js'
import connectDB from './config/db.js'

dotenv.config()

const port = process.env.PORT || 5000

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/api/goals', require('./routes/goalRoutes'))
app.use('/api/users', require('./routes/userRoutes'))

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server started on port ${port}`)
})