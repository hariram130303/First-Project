import express from "express";
import MenuItem from "../models/MenuItem.js";
const router = express.Router();

router.get("/", async (req,res)=> res.json(await MenuItem.find()));
router.post("/", async (req,res)=> res.json(await new MenuItem(req.body).save()));
router.put("/:id", async (req,res)=> res.json(await MenuItem.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete("/:id", async (req,res)=> { await MenuItem.findByIdAndDelete(req.params.id); res.json({ok:true}); });

export default router;
