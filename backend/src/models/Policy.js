import mongoose from "mongoose";

const policySchema = new mongoose.Schema({
  policyType: String,
  sumAssured: Number,
  premium: Number,
  term: Number,
  age: Number,
  rider: String,
  createdBy: mongoose.Schema.Types.ObjectId,
});

export default mongoose.model("Policy", policySchema);
