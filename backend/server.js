
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const User = require("./models/User"); 
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.get("/api/auth/test", (req, res) => {
    res.json({
        success: true,
        message: "Authentication routes are mounted correctly"
    });
});


app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "E-commerce Backend is Running!"
    });
});


app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend server is healthy"
    });
});

// Start server after database connection
async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("MySQL connection established successfully.");
        console.log("Registered models:", Object.keys(sequelize.models));

        await sequelize.sync();

console.log("Database tables synchronized successfully.");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to the database:", error.message);
        process.exit(1);
    }
}

startServer();
