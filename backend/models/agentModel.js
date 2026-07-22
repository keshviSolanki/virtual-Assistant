import mongoose from "mongoose";

const agentSchema = new mongoose.Schema(
  {},

  { timestamps: true },
); // timestap = jyare create thay tyare teno time pn aave atle

const Agent = mongoose.model("User", agentSchema);
export default Agent;
