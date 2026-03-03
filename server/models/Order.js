import mongoose from "mongoose";
const OrderSchema = new mongoose.Schema({
  items: [{ menuId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" }, qty: Number }],
  type: { type: String, enum:["Dine In", "Take Away"], default: "Dine In" },
  table: { type: Number }, // table number
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  status: { type: String, enum:["Processing","Done","Served","Not Picked Up"], default:"Processing" },
  createdAt: { type: Date, default: Date.now },
  assignedChef: { type: mongoose.Schema.Types.ObjectId, ref: "Chef" }
});
export default mongoose.models.Order || mongoose.model("Order", OrderSchema);