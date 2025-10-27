import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    dueDate: { type: String, required: true },
    dueTime: { type: String, required: true },

    category: {
      type: String,
      enum: ["FAVORITE", "WORK", "PERSONAL","LEARNING"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed" , "To-Do"],
      default: "Pending",
    },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    description: { type: String, required:true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
