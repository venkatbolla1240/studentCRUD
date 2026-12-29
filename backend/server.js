// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const connectDB = require("./config/db");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Database Connection
// connectDB();

// // Default Route
// app.get("/", (req, res) => {
//     res.send("Student CRUD REST API is Running");
// });

// // Student Routes
// app.use("/api/students", require("./routes/studentRoutes"));

// // Start Server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });


// Mongodb atlas code starts here

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default Route
app.get("/", (req, res) => {
    res.send("Student CRUD REST API is Running");
});

// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));

// Database Connection and Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        console.log("MongoDB Atlas Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Atlas Connection Failed:", error.message);
        process.exit(1);
    }
};

startServer();
