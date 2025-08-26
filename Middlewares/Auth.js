import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";
export const isAuthenticated = async (req, res, next) => {
  const token = req.header("Auth");
  if (!token) return res.json({ message: "Login fast" });
  const decode = jwt.verify(token, process.env.JWT);
  const id = decode.user_id;
  const user = await User.findById(id);
  if (!user) return res.json({ message: "User not found", message: false });
  req.user = user;
  next();
};
