import mongoose from 'mongoose'
import { User } from '../interface/user.interface'

type userDocument = mongoose.HydratedDocument<User>

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'user',
    },
  },
  { timestamps: true }
)

export const UserModel = mongoose.model<userDocument>('User', userSchema)
