import express from "express";
import Chef from "../models/Chef.js";
const router = express.Router();

router.get("/", async (req,res)=> {
  const chefs = await Chef.find();
  res.json(chefs);
});
router.post("/", async (req,res)=> {
  const chef = new Chef(req.body);
  await chef.save();
  res.json(chef);
});
router.put("/:id", async (req,res)=> {
  const updated = await Chef.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(updated);
});
router.delete("/:id", async (req,res)=> {
  await Chef.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});
export default router;
