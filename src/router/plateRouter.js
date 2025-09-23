const express = require("express");
const router = express.Router();
const plateCtrl = require("../controller/plateCtrl");
const authMiddleware = require("../middleware/authmiddleware");

router.post("/create", authMiddleware, plateCtrl.createPlate);
router.get("/plate/all", plateCtrl.getPlates);
router.get("/one", plateCtrl.getOne);
router.get("/:id", plateCtrl.getPlateById);
router.delete("/:id", authMiddleware, plateCtrl.deletePlate);

module.exports = router;
