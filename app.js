import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/index.js'
import cartRouter from './routes/cartRoutes.js'

dotenv.config()

const PORT = process.env.PORT || 5000

const app = express()
app.use(express.json())
app.use(cartRouter)

const start = async () => {
  try {
    await connectDB()
    app.listen(PORT, () => {
      console.log(`server started on port ${PORT}`)
    })
  } catch (error) {
    console.error(`Error starting server`)
  }
}
start()
