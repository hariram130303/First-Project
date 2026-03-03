import express from "express";
import Table from "../models/Table.js";
const router = express.Router();

router.get("/", async (req,res)=> res.json(await Table.find().sort({number:1})));
router.post("/", async (req,res)=>{
  const count = await Table.countDocuments();
  const t = await new Table({...req.body, number: count+1}).save();
  res.json(t);
});
router.put("/:id", async (req,res)=> res.json(await Table.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete("/:id", async (req,res)=>{
  await Table.findByIdAndDelete(req.params.id);
  // resequence numbers
  const all = await Table.find().sort({number:1});
  for(let i=0;i<all.length;i++){ all[i].number = i+1; await all[i].save(); }
  res.json({ok:true});
});

export default router;
