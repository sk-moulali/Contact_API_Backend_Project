import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";

const app = express();

app.use(bodyParser.json());
// app.use(express.urlencoded({ extended: true, limit: "10MB" }));

const PORT = process.env.PORT || 2000;

mongoose
  .connect(process.env.DB_URL, {
    dbName: "contacts",
  })
  .then(() => console.log(`Database connected successfully..!`))
  .catch((err) => console.log(`Error : ${err}`));

app.get("/", (req, res) => {
  res.json({
    name: "Shaik Moulali",
    age: 24,
    address: "Sattenapalle",
  });
});

//User Routes...
app.use("/api/user", userRouter);

//Contact Routes...
app.use("/api/contact", contactRouter);

app.listen(PORT, () => {
  console.log(`server is running on port : http://localhost:${PORT}`);
});
