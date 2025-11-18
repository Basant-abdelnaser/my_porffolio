const mongoose = require("mongoose");

const othersSchema = new mongoose.Schema({
  personalImg: {
    type: String,
    required: true,
  },
  job: {
    type: String,
    required: true,
  },
  homeTxt: {
    type: String,
    required: true,
  },
  aboutTxt: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Others", othersSchema);
