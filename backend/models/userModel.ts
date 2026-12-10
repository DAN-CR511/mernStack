import mongoose, { Document, Model, Schema, Types } from "mongoose";

// Define the structure of a user document.
interface IUser {
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String, 
        required: [true, 'Please add a name']
    },
    email: {
        type: String, 
        required: [true, 'Please add an email'],
        unique: true
    },
    password: {
        type: String, 
        required: [true, 'Please add a password']
    },
  }, 
  {
    timestamps: true
  }
) 

// Create the user model
const User = mongoose.model<IUser>('User', userSchema)

export default User