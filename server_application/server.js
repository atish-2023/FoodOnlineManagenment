const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config({ path: __dirname + '/../.env' });

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Root route
app.get("/", (req, res) => {
    res.json({
        message: "FoodieWorld API Server is running!",
        version: "1.0.0",
        endpoints: {
            foods: "/api/foods",
            users: "/api/users"
        },
        status: "Active"
    });
});

// Import Routes
const foodRoutes = require("./routes/foodRoutes");
app.use("/api/foods", foodRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected..."))
    .catch((err) => console.error(err));

// Start the server


const PORT = process.env.PORT || 4000;

// Listen on all network interfaces (0.0.0.0) to allow mobile access
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Mobile devices can access via: http://192.168.1.137:${PORT}`);
});
