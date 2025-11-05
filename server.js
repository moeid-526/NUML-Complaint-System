const express = require("express");
const { MongoClient } = require("mongodb");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const port = 3000;
const mongoURI = "mongodb://localhost:27017"; // MongoDB connection string
const dbName = "ComplaintsDB";

// Middleware
app.use(cors({ origin: 'http://127.0.0.1:5501' }));  // Allow requests from the frontend origin
app.use(bodyParser.json());

// Connect to MongoDB
let db;
MongoClient.connect(mongoURI, { useUnifiedTopology: true })
  .then((client) => {
    db = client.db(ComplaintsDB);
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.error(err));

// API to handle complaint submission
app.post("/submitComplaint", (req, res) => {
  const { name, systemId, date, category, complaintDescription } = req.body;
  const timestamp = new Date();

  const complaint = {
    name,
    systemId,
    date,
    category,
    complaintDescription,
    timestamp,
  };

  db.collection("complaintData")
    .insertOne(complaint)
    .then(() => res.status(200).send("Complaint submitted successfully"),console.log("Complaint saved:", complaint))
    .catch((err) => res.status(500).send("Failed to submit complaint"));
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
