const skills = require("../models/skills");
const Skill = require("../models/skills");

exports.addSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find();
    res.status(200).json(skills);
  } catch (err) {
    res.status(404).json({ message: "failed to get all skills" });
  }
};
exports.getSkillById = async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) {
    return res.status(404).json({ message: "skill not found" });
  }
  res.status(200).json(skill);
};
exports.updateSkill = async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!skill) {
    return res.status(404).json({ message: "skill not found" });
  }
  res.status(200).json(skill);
};
exports.deleteSkill = async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    return res.status(404).json({ message: "skill not found" });
  }
  res.status(200).json({ message: "skill deleted" });
};
