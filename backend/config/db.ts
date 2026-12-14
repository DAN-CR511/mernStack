import mongoose from 'mongoose'
import 'colors'

const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGO_URI

        if(!mongoURI) {
            throw new Error('MONGO_URI is not defined')
        }
        
        const conn = await mongoose.connect(mongoURI)

        console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline)
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}


export default connectDB