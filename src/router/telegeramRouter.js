const express = require("express");
const router = express.Router();
const { notifyAuctionWinner, notifyPlateBuyer } = require("../helpers/telegramConnection");
const authMiddleware = require("../middleware/authmiddleware");
const isAdmin = require("../middleware/isadminMiddleware");

router.post("/auction-winner", authMiddleware, isAdmin, async (req, res) => {
  try {
    const { userId, plateNumber } = req.body;
    await notifyAuctionWinner(userId, plateNumber);
    res.status(200).json({ message: "Auction g'olibiga xabar yuborildi" });
  } catch (error) {
    res.status(500).json({ message: "Xabar yuborishda xato", error: error.message });
  }
});

router.post("/plate-buyer", authMiddleware, isAdmin, async (req, res) => {
  try {
    const { userId, plateNumber } = req.body;
    await notifyPlateBuyer(userId, plateNumber);
    res.status(200).json({ message: "Plate sotib oluvchiga xabar yuborildi" });
  } catch (error) {
    res.status(500).json({ message: "Xabar yuborishda xato", error: error.message });
  }
});

module.exports = router;
