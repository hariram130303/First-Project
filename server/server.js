import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import chefsRoutes from "./routes/chefs.js";
import ordersRoutes from "./routes/orders.js";
import tablesRoutes from "./routes/tables.js";
import clientsRoutes from "./routes/clients.js";
import menuRoutes from "./routes/menu.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/chefs", chefsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/tables", tablesRoutes);
app.use("/api/clients", clientsRoutes);
app.use("/api/menu", menuRoutes);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(()=> {
  console.log("MongoDB connected");
  app.listen(PORT, ()=>console.log(`Server started on ${PORT}`));
})
.catch(err => console.error("DB connection error:", err));
