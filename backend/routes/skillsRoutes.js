const express = require("express");
const router = express.Router();
const skillsController = require("../controllers/skillsController");

router.get("/", skillsController.getAllSkills);
router.get("/:id", skillsController.getSkillById);
router.post("/", skillsController.addSkill);
router.put("/:id", skillsController.updateSkill);
router.delete("/:id", skillsController.deleteSkill);
module.exports = router;
