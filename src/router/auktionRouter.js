const express = require("express");
const router = express.Router();
const auktionCtrl = require("../controller/auktionCtrl");
const authMiddleware = require("../middleware/authmiddleware");

router.post("/create", authMiddleware, auktionCtrl.createAuction);
router.post("/bid/:auctionId", authMiddleware, auktionCtrl.placeBid);
router.post("/close/:auctionId", authMiddleware, auktionCtrl.closeAuction);

module.exports = router;
