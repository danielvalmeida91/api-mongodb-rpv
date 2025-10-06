import 'dotenv/config'
import mongoose from 'mongoose'

export const connectMongo = async () => {
    const uri = process.env.MONGO_URL + process.env.MONGO_DATABASE
    try {
        await mongoose.connect(uri)
        console.log('Connected to MongoDB.')
    } catch (error) {
        console.error('Error to connecting MongoDB.')
    }    
}