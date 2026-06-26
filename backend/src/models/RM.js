import mongoose from 'mongoose'

const rmSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    department: { type: String, required: true },
  },
  { timestamps: true },
)

export const RM = mongoose.model('RM', rmSchema)
