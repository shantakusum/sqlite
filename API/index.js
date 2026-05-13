
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const sequelize = require("./db");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

sequelize.sync()
  .then(() => console.log("Database synced"));

app.get("/", (req, res) => {
  res.send("API is running ");
});
//GET (DB se data fetch)
app.get("/users", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});
// POST API to insert data
// app.post("/users", async (req, res) => {
//   try {
//     const user = await User.create(req.body);
//     res.json(user);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// });
app.post("/users", async (req, res) => {
  
  try {
    const { name, age, email, address, password } = req.body;
    // password hash
    const hashedPassword = await bcrypt.hash(password, 10);
    // user create
    const user = await User.create({
      name,
      age,
      email,
      address,
      password: hashedPassword
    });
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});
//PUT API
app.put("/users/:id", async (req, res) => {
  await User.update(req.body, {
    where: {
      id: req.params.id
    }
  });

  res.json({
    message: "User updated"
  });
});
// DELETE API
app.delete("/users/:id", async (req, res) => {
  await User.destroy({
    where: {
      id: req.params.id
    }
  });

  res.json({
    message: "User deleted"
  });
});

//login api

app.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // email check
    const user = await User.findOne({
      where: {
        email: email
      }
    });
    
    // user not found
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

     // password check
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );
    if (!isMatch) {
      return res.send("Invalid password");
     }

    // success
    res.json({
      message: "Login successful",
      user
    });

  } catch (err) {

    res.status(500).json(err);

  }

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});