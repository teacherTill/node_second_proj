import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL)
    console.log(`connected to MongoDB ${conn.connection.host}`)
  } catch (error) {
    console.error(`Error connection to database: ${error}`)
    process.exit(1)
  }
}

export default connectDB
