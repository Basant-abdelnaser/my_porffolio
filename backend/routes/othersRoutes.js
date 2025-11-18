const express = require("express");
const upload = require("../upload_middleware/uploadMiddleware");
const router = express.Router();
const multer = require("multer");

const OtherController = require("../controllers/othersController");
router.get("/", OtherController.getAllOtherInfo);
router.get("/:id", OtherController.getOtherInfoById);
router.post("/", upload.single("personalImg"), OtherController.addOtherInfo);
router.put(
  "/:id",
  upload.single("personalImg"),
  OtherController.updateOtherInfo
);

router.delete("/:id", OtherController.deleteOtherInfo);
module.exports = router;
