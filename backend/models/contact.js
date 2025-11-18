const mongoose = require("mongoose");
const contactSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  whatsapp: {
    type: String,
    required: true,
  },
  linkedIn: {
    type: String,
    required: true,
  },
  github: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("Contact", contactSchema);
