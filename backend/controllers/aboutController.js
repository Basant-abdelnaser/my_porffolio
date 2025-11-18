const About = require("../models/about");

exports.addAboutCard = async (req, res) => {
  try {
    const newCard = new About(req.body);
    await newCard.save();
    res.status(201).json(newCard);
  } catch (err) {
    res.status(404).json({ message: "failed to add about card" });
  }
};
exports.getAllCards = async (req, res) => {
  try {
    const cards = await About.find();
    res.status(200).json(cards);
  } catch (err) {
    res.status(404).json({ message: "failed to get all about cards" });
  }
};
exports.getAboutCardById = async (req, res) => {
  const card = await About.findById(req.params.id);
  if (!card) {
    return res.status(404).json({ message: "card not found" });
  }
  res.status(200).json(card);
};
exports.updateAboutCard = async (req, res) => {
  const card = await About.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!card) {
    return res.status(404).json({ message: "about card not found" });
  }
  res.status(200).json(card);
};
exports.deleteAboutCard = async (req, res) => {
  const card = await About.findByIdAndDelete(req.params.id);
  if (!card) {
    return res.status(404).json({ message: "about card not found" });
  }
  res.status(200).json({ message: "about card deleted" });
};
