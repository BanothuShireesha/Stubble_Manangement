const express = require("express");
const cors = require("cors");
const path = require("path"); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Import Routes
const authRoutes = require("./routes/authRoutes");
const requestRoutes = require("./routes/requestRoutes");
const fertilizerRoutes = require("./routes/fertilizerRoutes");
const chatRoutes = require("./routes/chatRoutes");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/fertilizers", fertilizerRoutes);
app.use("/api/chat", chatRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("Stubble Management API Running...");
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});