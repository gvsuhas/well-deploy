import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import foodRouter from "./routes/foodRoute.js";
import "dotenv/config";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

// App config
const app = express();
const port = process.env.PORT || 4000;

// ✅ Middlewares
app.use(express.json());

// ✅ Allow CORS for both Frontend & Admin URLs
app.use(
  cors({
    origin: [
      "https://wellbite-deploy.vercel.app", // frontend (user website)
      "https://wellbite-admin.vercel.app",  // admin dashboard
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ✅ Database connection
connectDB();

// ✅ API endpoints
app.use("/api/user", userRouter);
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

// ✅ Default route
app.get("/", (req, res) => {
  res.send("API Working ✅");
});

// ✅ Start server
app.listen(port, () =>
  console.log(`✅ Server started on http://localhost:${port}`)
);
