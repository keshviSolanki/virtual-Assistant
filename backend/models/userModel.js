import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    assistantName: {
      type: String,
      required: false,
    },
    assistantImg: {
      type: String,
    },
    history: [{ type: String }],
    dailyQuestions: {
      type: Number,
      default: 0,
    },

    lastQuestionDate: {
      type: Date,
      default: Date.now,
    },
  },

  { timestamps: true },
); // timestap = jyare create thay tyare teno time pn aave atle

const User = mongoose.model("User", userSchema);
export default User;
