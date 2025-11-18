const Contact = require("../models/contact");

exports.addContactInfo = async (req, res) => {
  try {
    const newContactInfo = new Contact(req.body);
    await newContactInfo.save();
    console.log(newContactInfo);

    res.status(201).json(newContactInfo);
  } catch (err) {
    res.status(404).json({ message: "failed to add contact info" });
    console.log(err);
  }
};
exports.getAllContactInfo = async (req, res) => {
  try {
    const contactInfo = await Contact.find();
    res.status(200).json(contactInfo);
  } catch (err) {
    res.status(404).json({ message: "failed to get contactInfo" });
  }
};
exports.getContactInfoById = async (req, res) => {
  const contactInfo = await Contact.findById(req.params.id);
  if (!contactInfo) {
    return res.status(404).json({ message: "contactInfo not found" });
  }
  res.status(200).json(contactInfo);
};
exports.updateContactInfo = async (req, res) => {
  const contactInfo = await Contact.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!contactInfo) {
    return res.status(404).json({ message: "contactInfo not found" });
  }
  res.status(200).json(contactInfo);
};
exports.deleteContactInfo = async (req, res) => {
  const contactInfo = await Contact.findByIdAndDelete(req.params.id);
  if (!contactInfo) {
    return res.status(404).json({ message: "contactInfo not found" });
  }
  res.status(200).json({ message: "contactInfo deleted" });
};
