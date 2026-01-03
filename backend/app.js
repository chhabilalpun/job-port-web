require("dotenv").config();
const { connectDB } = require("./db/dbconfig");
const express = require("express");
const app = express();

// Import Controllers
const userController = require("./controllers/userController");
const jobController = require("./controllers/jobController");

// Middleware
app.use(express.json()); // Essential for CRUD to read JSON from req.body

// Database Connection
connectDB(); // Authenticates and synchronizes tables

// API Check (Optional but good to keep one simple one)
app.get("/", (req, res) =>
  res.status(200).json({ message: "Server is running successfully" })
);

// CRUD Endpoints for Users
app.post("/users", userController.createUser); // CREATE
app.get("/users", userController.getUsers); // READ ALL
app.patch("/users/:id", userController.updateUser); // UPDATE (Requires ID)
app.delete("/users/:id", userController.deleteUser); // DELETE (Requires ID)

// Job CRUD Endpoints
app.post("/jobs", jobController.createJob);
app.get("/jobs", jobController.getJobs);
app.patch("/jobs/:id", jobController.updateJob);
app.delete("/jobs/:id", jobController.deleteJob);

// --- Server Start ---
const PORT = process.env.PORT || 4001; // Use .env PORT or default to 4001

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
