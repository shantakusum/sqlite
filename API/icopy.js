
console.log("hell0 api");
const express = require("express");  // express import
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const app = express();  // create server
app.use(cors()); 
app.use(express.json()); // postman se JSON data readable 
// DB connection

const db = new sqlite3.Database("users.db");

// table
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  age INTEGER,
  email TEXT,
  address TEXT
)`);

app.get("/", (req, res) => {
  res.send("API is running ");
});
//GET (DB se data fetch)
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, result) => {
    if (err) {
      return res.send(err);
    }
    res.json(result);
  });
});

// POST API to insert data
app.post('/users', (req, res) => {
  console.log("BODY:", req.body);
  const { name, age, email, address } = req.body;
  const sql = 'INSERT INTO users (name, age, email, address) VALUES (?, ?, ?, ?)';
  db.run(sql, [name, age, email, address], (err, result) => {
    if (err) {
      res.send(err);
    } 
      res.json({
      id: this.lastID,
      name,
      age,
      email,
      address
    });
  });
});
//PUT API
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  // validation
  if (!name || !email) {
    return res.status(400).json({
      message: "Name and emails required"
    });
  }

  const sql = "UPDATE users SET name=?, email=? WHERE id=?";

  db.run(sql, [name, email, id], function (err) {
    if (err) return res.send(err);

    if (this.changes === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User updated successfully"
    });
  });
});
// DELETE API
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM users WHERE id=?";

  db.run(sql, [id], function (err) {
    if (err) return res.send(err);

    if (this.changes === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      message: "User deleted successfully"
    });
  });
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});