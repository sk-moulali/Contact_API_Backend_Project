import { Contact } from "../Models/Contact.js";

//get all contacts
export const getAllContacts = async (req, res) => {
  const userContact = await Contact.find();

  if (!userContact)
    return res.json({ message: "No contact exist", success: false });

  res.json({ message: "All contacts are fetched successfully", userContact });
};

//create new contact
export const newContact = async (req, res) => {
  const { name, email, phone, type } = req.body;
  if ((name === "" || email === "" || phone === "", type === ""))
    return res.json({ message: "All fields are required" });
  let savedContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user: req.user,
  });
  res.json({
    message: "Contact saved successfully",
    savedContact,
    success: true,
  });
};

//update contact by id
export const updateContactById = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;

  let updatedContact = await Contact.findByIdAndUpdate(
    id,
    { name, email, phone, type, user: req.user },
    { new: true }
  );

  if (!updatedContact)
    return res.json({ message: "No contact exist", success: false });
  res.json({ message: "Contact updated successfully", updatedContact });
};

//delete contact by id
export const deleteContactById = async (req, res) => {
  const id = req.params.id;
  const deleteContact = await Contact.findByIdAndDelete(id);
  if (!deleteContact)
    return res.json({ message: "No contact exist", success: false });
  res.json({ message: "Contact deleted successfully" });
};

//get contact by id
export const getContactById = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.findById(id);
  if (!userContact)
    return res.json({ message: "No contact find", success: false });

  res.json({
    message: "Contact fetched successfully",
    userContact,
    success: false,
  });
};
//get contact by user id
export const getContactByUserId = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.find({ user: id });
  if (!userContact)
    return res.json({ message: "No contact find", success: false });

  res.json({
    message: "User specific contact fetched successfully",
    userContact,
    success: false,
  });
};
