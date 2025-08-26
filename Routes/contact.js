import express from "express";
import {
  newContact,
  getAllContacts,
  getContactById,
  updateContactById,
  deleteContactById,
  getContactByUserId,
} from "../Controllers/contact.js";

import { isAuthenticated } from "../Middlewares/Auth.js";

const route = express.Router();

//Get all contacts
route.get("/", getAllContacts);

//new contact
route.post("/new", isAuthenticated, newContact);

//get contact by id
route.get("/:id", getContactById);

//update contact by id
route.post("/:id", isAuthenticated, updateContactById);

//delete contact by id
route.delete("/:id", isAuthenticated, deleteContactById);

//get user specific contact by id
route.get("/userid/:id", getContactByUserId);

export default route;
