const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const travelRoutes = require("./routes/travelRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Travel Planner Backend is Running 🚀"
    });
});

// Travel Routes
app.use("/api/travel", travelRoutes);

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});