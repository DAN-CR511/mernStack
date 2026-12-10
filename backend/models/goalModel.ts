import mongoose, { Document, Model, Schema, Types } from "mongoose";

// 1.  Interface describing a goal document
interface IGoal {
    user: Types.ObjectId;
    text: string;
    createdAt: Date;
    updatedAt: Date;
}

// 2. Defining the mongoose schema typed with the interface
const goalSchema = new mongoose.Schema<IGoal>(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        text: {
            type: String,
            required: [true, 'Please add a text value'],
        },
    },
    {
        timestamps: true,
    }
);

// 3. Typed model (the '||' check avoids "OverwriteModelError" with hot reload)
const Goal = mongoose.model<IGoal>("Goal", goalSchema);

export default Goal;
