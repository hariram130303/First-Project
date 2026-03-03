import mongoose from "mongoose";
const TableSchema = new mongoose.Schema({
  number: Number,
  name: String,
  chairs: { type: Number, default: 2},
  reserved: { type: Boolean, default: false }
});
export default mongoose.models.Table || mongoose.model("Table", TableSchema);