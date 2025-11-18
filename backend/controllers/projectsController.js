const Project = require("../models/projects");
exports.addProject = async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(404).json({ message: "failed to add project" });
  }
};
exports.getAllProjects = async (req, res) => {
  const projects = await Project.find();
  res.status(200).json(projects);
};

exports.updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }
  res.status(200).json(project);
};

exports.deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    return res.status(404).json({ message: "project not found" });
  }
  res.status(200).json({ message: "project deleted" });
};

exports.getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(404).json({ message: "project not found" });
  }
  res.status(200).json(project);
};
