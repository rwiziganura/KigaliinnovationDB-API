const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const todoRoutes = require("./routes/todos");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ⚡ Serve static frontend files from public folder
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/todos", todoRoutes);

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
