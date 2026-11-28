import express from "express";
import linkRoutes from "./routes/link.route.js";

const app = express()

app.use(express.json())

app.use("/api/link", linkRoutes);
app.get("/", (req, res) => {
    console.log("Welcome to HopLink API 😎")
    return res.status(200).json({
        message: "Welcome to HopLink API 😎"
    })
})

export default app