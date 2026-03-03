import mongoose from "mongoose";
const ChefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ordersTaken: { type: Number, default: 0 }
});
export default mongoose.models.Chef || mongoose.model("Chef", ChefSchema);