import mongoose from 'mongoose'

let isConnected = false

export async function connectDB() {
  if (isConnected) return

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/employee_remarks'

  await mongoose.connect(uri, {
    bufferCommands: false,
  })

  isConnected = true
  console.log('MongoDB connected')
}
