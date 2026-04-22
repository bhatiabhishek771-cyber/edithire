const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/jobs", (req, res) => {
  let data = JSON.parse(fs.readFileSync("data.json"));
  res.json(data);
});

app.post("/jobs", (req, res) => {
  let data = JSON.parse(fs.readFileSync("data.json"));
  data.push(req.body);
  fs.writeFileSync("data.json", JSON.stringify(data));
  res.send("Job added");
});

app.listen(3000, () => console.log("Server running on port 3000"));