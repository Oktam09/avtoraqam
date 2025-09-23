const Auction = require("../model/auktionModel");
const Plate = require("../model/plateModel");
const User = require("../model/userModel");
const { sendTelegramMessage } = require("../helpers/telegramConnection");

const createAuction = async (req, res) => {
  try {
    const { plateId, startingPrice } = req.body;

    const plate = await Plate.findById(plateId);
    if (!plate) {
      return res.status(404).json({ message: "Plate topilmadi" });
    }

    const auction = await Auction.create({
      plate: plateId,
      startingPrice,
      currentPrice: startingPrice,
      status: "open",
      createdBy: req.user.id,
    });

    res.status(201).json({ message: "Auksion yaratildi", auction });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

const placeBid = async (req, res) => {
  try {
    const { auctionId } = req.params;
    const { bidAmount } = req.body;

    const auction = await Auction.findById(auctionId).populate("highestBidder");
    if (!auction) {
      return res.status(404).json({ message: "Auksion topilmadi" });
    }

    if (auction.status !== "open") {
      return res.status(400).json({ message: "Auksion yopilgan" });
    }

    if (bidAmount <= auction.currentPrice) {
      return res
        .status(400)
        .json({ message: "Summangiz hozirgi narxdan yuqori bo'lishi kerak" });
    }

    const user = await User.findById(req.user.id);
    if (user.balance < bidAmount) {
      return res.status(400).json({ message: "Balansingiz yetarli emas" });
    }

    auction.currentPrice = bidAmount;
    auction.highestBidder = req.user.id;
    await auction.save();

    res.status(200).json({ message: "Pul tikildi!", auction });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

const closeAuction = async (req, res) => {
  try {
    const { auctionId } = req.params;

    const auction = await Auction.findById(auctionId)
      .populate("plate highestBidder");
    if (!auction) {
      return res.status(404).json({ message: "Auksion topilmadi" });
    }

    if (auction.status === "closed") {
      return res.status(400).json({ message: "Auksion allaqachon yopilgan" });
    }

    auction.status = "closed";
    await auction.save();

    if (auction.highestBidder) {
      auction.plate.owner = auction.highestBidder;
      await auction.plate.save();

      const winner = auction.highestBidder;
      if (winner.telegramUsername) {
        await sendTelegramMessage(
          winner.telegramUsername,
          `🎉 Tabriklaymiz, siz ${auction.plate.plateNumber} raqamli nomerni auksionda yutib oldingiz!\n\nIltimos, 15 kun ichida uni olib keting.`
        );
      }
    }

    res.status(200).json({ message: "Auksion yopildi", auction });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

// 🔽 Pastda export
module.exports = {
  createAuction,
  placeBid,
  closeAuction,
};
