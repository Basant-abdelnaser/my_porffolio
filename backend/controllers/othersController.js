const Others = require("../models/others");

exports.addOtherInfo = async (req, res) => {
  try {
    const { job, homeTxt, aboutTxt } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const personalImg = `${req.protocol}://${req.get("host")}/uploads/${
      req.file.filename
    }`;

    const newInfo = new Others({
      personalImg,
      job,
      homeTxt,
      aboutTxt,
    });

    await newInfo.save();

    res.status(201).json(newInfo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add info" });
  }
};
exports.updateOtherInfo = async (req, res) => {
  try {
    const id = req.params.id;

    console.log("=== UPDATE DEBUG ===");
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const existingDoc = await Others.findById(id);
    if (!existingDoc) {
      return res.status(404).json({ message: "Profile not found" });
    }

    let imagePath = existingDoc.personalImg;

    // Fix: handle single file upload correctly
    if (req.file) {
      imagePath = `${req.protocol}://${req.get("host")}/uploads/${
        req.file.filename
      }`;
    }

    const updateData = {
      homeTxt: req.body.homeTxt,
      aboutTxt: req.body.aboutTxt,
      job: req.body.job,
      personalImg: imagePath,
    };

    const updated = await Others.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(updated);
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res
      .status(500)
      .json({ message: "Failed to update info", error: err.message });
  }
};

exports.deleteOtherInfo = async (req, res) => {
  const otherInfo = await Others.findByIdAndDelete(req.params.id);
  if (!otherInfo) {
    return res.status(404).json({ message: "Info not found" });
  }
  res.status(200).json({ message: "Info deleted" });
};
exports.getAllOtherInfo = async (req, res) => {
  try {
    const otherInfo = await Others.find();
    res.status(200).json(otherInfo);
  } catch (err) {
    res.status(404).json({ message: "failed to get info" });
  }
};
exports.getOtherInfoById = async (req, res) => {
  const otherInfo = await Others.findById(req.params.id);
  if (!otherInfo) {
    return res.status(404).json({ message: "Info not found" });
  }
  res.status(200).json(otherInfo);
};
