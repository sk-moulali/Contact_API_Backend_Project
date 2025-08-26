import bcrypt from "bcryptjs";
import { User } from "../Models/User.js";
import jwt from "jsonwebtoken";

// import dotenv from "dotenv";
// dotenv.config({ path: "../.env" });

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (name === "" || email === "" || password === "")
    return res.json({ message: "All fields are required" });
  let user = await User.findOne({ email });
  if (user) {
    res.json({
      message: "User already existed with same email_id",
      success: false,
    });
  } else {
    const hashPassword = await bcrypt.hash(password, 10);
    user = await User.create({ name, email, password: hashPassword });
  }

  res.json({ message: "user created successfully", success: true });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (email === "" || password === "")
    return res.json({ message: "All fields are required" });

  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "User not exist", success: false });

  const validpassword = await bcrypt.compare(password, user.password);

  if (!validpassword)
    return res.json({ message: "Invalid Password", success: false });

  const token = jwt.sign({ user_id: user._id }, process.env.JWT, {
    expiresIn: "1h",
  });

  res.json({ message: `Welcome : ${user.name}`, token, success: true });
};
