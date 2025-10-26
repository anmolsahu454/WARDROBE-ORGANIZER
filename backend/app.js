// Import required modules
const express = require("express");
const app = express();

const path = require("path");
const fs = require("fs").promises; // For async file operations
const rootDir = require("./utils/pathUtils"); // Utility for root directory path
const userRouter = require("./userRoute"); // Import user-related routes
const cors = require("cors"); // For enabling CORS

// Enable CORS for requests from the React dev server
app.use(
  cors({
    origin: "http://localhost:5173", // Allow requests from your React dev server
  })
);

// Helper function to read JSON data from a file
async function readFile(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") return []; // Return empty array if file doesn't exist
    throw err;
  }
}

// Helper function to write JSON data to a file
async function writeFile(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

// Middleware to serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// Middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: false }));

// Middleware to parse JSON bodies
app.use(express.json()); // Needed for JSON APIs

// Mount all user routes under /api
app.use("/api", userRouter);

// Start the server on port 3200
const PORT = 3200;
app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
