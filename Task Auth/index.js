import express from "express";
import bcrypt from "bcryptjs";
import cors from "cors";
const app = express();
const PORT = 5000;
const users = [];

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  const findUser = users.filter((user) => user.id == id);
  if (findUser.length ==0) {
    return res.status(409).json({
      success: false,
      message: "User not exists!",
    });
  }
  res.status(200).json({
    success: true,
    message: "Success",
    user:findUser[0],
  });
});
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const findUser = users.filter((user) => user.username == username);
  if (findUser.length == 1) {
    return res.status(409).json({
      success: false,
      message: "User already exists!",
    });
  
  }
  const salt = bcrypt.genSaltSync(10);
  const hash = await bcrypt.hash(password, salt);
  const user = {
    id: crypto.randomUUID(),
    username,
    password: hash,
    created_at: Date(),
  };
  users.push(user);
  res.status(201).json({
    success: true,
    message: "User registered successfully",
    user,
  });
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const findUser = users.filter((user) => user.username == username);
  if (findUser.length != 1) {
    return res.status(401).json({
      success: false,
      message: "Username or password is not correct!",
    });
  }
  const user = findUser[0];
  const cmp = await bcrypt.compare(password, user.password);
  if (!cmp) {
    return res.status(401).json({
      success: false,
      message: "Username or password is not correct!",
    });
  }

  res.status(200).json({
    success: true,
    message: "Login Successfull",
    user,
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
