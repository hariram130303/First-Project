import express from "express";
import Client from "../models/Client.js";
const router = express.Router();
router.get("/", async (req,res)=> res.json(await Client.find()));
router.post("/", async (req,res)=> res.json(await new Client(req.body).save()));
export default router;
