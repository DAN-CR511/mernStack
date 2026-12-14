import express from 'express'
import goalRoutes from './routes/goalRoutes.js'
import userRoutes from './routes/userRoutes.js'
import dotenv from 'dotenv'
import { errorHandler } from './middleware/errorMiddleware.js'
import connectDB from './config/db.js'

dotenv.config()

const port = process.env.PORT || 5000

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/api/goals', goalRoutes)
app.use('/api/users', userRoutes)

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server started on port ${port}`)
})