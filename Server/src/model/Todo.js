import mongoose from 'mongoose';
const { Schema } = mongoose;

const todoSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true }
});

export default mongoose.model("Todo", todoSchema);
