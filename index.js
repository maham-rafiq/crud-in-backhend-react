const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" }
];

app.get("/", (req, res) => {
  res.send("Server sahi chal raha hai! 🚀");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: "Naam dena zaroori hai" });
  }

  const newUser = {
    id: Date.now(),
    name: req.body.name
  };

  users.push(newUser);
  res.json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!req.body.name) {
    return res.status(400).json({ message: "Name required" });
  }

  user.name = req.body.name;

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  users = users.filter(u => u.id !== id);

  res.json({ message: "User delete ho gaya" });
});

app.listen(3000, () => {
  console.log("Server port 3000 par active hai");
});