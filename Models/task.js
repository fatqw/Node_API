import mongoose from "mongoose";

const Schema = mongoose.Schema;

const taskSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  
  },
  isCompleted: {
    type: Boolean, 
    default: false, 
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true, 
  },
  createDate: { 
    type: Date,
    default: Date.now,
  }
});

export const Task = mongoose.model("Task", taskSchema); 