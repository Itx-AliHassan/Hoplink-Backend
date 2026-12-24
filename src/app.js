import express from "express";
import linkRoutes from "./routes/link.route.js";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import userRouter from "./routes/user.route.js";

const app = express()

const allowedOrigins = [
    "https://hoplink.netlify.app",
    "https://hop-link-xi.vercel.app",
    "http://localhost:5173"
];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));



app.use(clerkMiddleware())
app.use(express.json())

app.use("/api/link", linkRoutes);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
    return res.status(200).json({ message: "Welcome to HopLink API 😎" })
})

export default app
