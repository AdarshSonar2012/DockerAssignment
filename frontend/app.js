const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

const BACKEND_URL = process.env.BACKEND_URL;

app.get("/", (req, res) => {
  res.render("form");
});

app.post("/submit", async (req, res) => {
  const formData = req.body;

  try {
    const response = await axios.post(BACKEND_URL, formData);
    res.send(response.data);
  } catch (error) {
    console.error(error.message);
    res.send("Error connecting to backend");
  }
});

app.listen(5000, () => {
  console.log("Frontend running on port 5000");
});
