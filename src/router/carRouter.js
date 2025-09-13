const express = require("express");
const router = express.Router();
const carCtrl = require("../controller/carCtrl");
const authMiddleware = require("../middleware/authmiddleware");

router.post("/create", authMiddleware, carCtrl.createCar);
router.get("/mycars", authMiddleware, carCtrl.getMyCars);
router.get("/all", authMiddleware, carCtrl.getAllCars);
router.delete("/:carId", authMiddleware, carCtrl.deleteCar);

module.exports = router;
