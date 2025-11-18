const express = require("express");
const AboutController = require("../controllers/aboutController");
const router = express.Router();
router.get("/", AboutController.getAllCards);
router.get("/:id", AboutController.getAboutCardById);
router.post("/", AboutController.addAboutCard);
router.put("/:id", AboutController.updateAboutCard);
router.delete("/:id", AboutController.deleteAboutCard);
module.exports = router;
