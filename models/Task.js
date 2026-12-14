const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: { type: String },
    isCompleted: { type: Boolean, default: false, required: true },
    dueDate: { type: Date },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// Send "id" instead of MongoDB's "_id" and "__v"
taskSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  },
});

module.exports = mongoose.model("Task", taskSchema);
