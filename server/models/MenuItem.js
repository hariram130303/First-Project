import mongoose from "mongoose";
const MenuSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  averagePreparationTime: String,
  category: String,
  stock: { type: Number, default: 1 }
});
export default mongoose.models.MenuItem || mongoose.model("MenuItem", MenuSchema);