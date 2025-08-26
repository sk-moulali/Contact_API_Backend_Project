import express from "express";
import { register, login } from "../Controllers/user.js";

const router = express.Router();

//User Register
router.post("/register", register);

//User Login
router.post("/login", login);

export default router;
