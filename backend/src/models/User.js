import mongoose from "mongoose";
import { maskName, maskMobile } from "../utils/mask.js";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dob: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, unique: true },
  password: { type: String, required: true },
});

// Mask sensitive data before saving (DB-friendly)
userSchema.pre("save", function (next) {
  this.name = maskName(this.name);
  this.mobile = maskMobile(this.mobile);
  next();
});

export default mongoose.model("User", userSchema);
