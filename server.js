const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello! My Node.js application is running inside Docker!");
});

app.get("/about", (req, res) => {
  res.send("This is my Dockerized Node.js application.");
});

app.post("/data", (req, res) => {
  res.send("Data received successfully!");
});

app.get("/user", (req, res) => {
  res.send("User endpoint accessed!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
