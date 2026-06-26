import mongoose from 'mongoose'

const remarkSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true },
    date: { type: String, required: true },
    score: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true },
  },
  { timestamps: true },
)

remarkSchema.index({ employeeId: 1, date: 1 }, { unique: true })

export const Remark = mongoose.model('Remark', remarkSchema)
