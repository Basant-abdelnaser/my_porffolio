const express = require("express");
const router = express.Router();
const ContactController = require("../controllers/contactConroller");
router.get("/", ContactController.getAllContactInfo);
router.get("/:id", ContactController.getContactInfoById);
router.post("/", ContactController.addContactInfo);
router.put("/:id", ContactController.updateContactInfo);
router.delete("/:id", ContactController.deleteContactInfo);
module.exports = router;
