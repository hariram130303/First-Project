import express from "express";
import Order from "../models/Order.js";
const router = express.Router();

router.get("/", async (req,res)=> res.json(await Order.find().populate('client').populate('assignedChef')));
router.post("/", async (req,res)=>{
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});
router.put("/:id", async (req,res)=> res.json(await Order.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete("/:id", async (req,res)=>{ await Order.findByIdAndDelete(req.params.id); res.json({ok:true}); });

export default router;
