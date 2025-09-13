const mongoose = require("mongoose");

const auctionSchema = new mongoose.Schema(
  {
    plate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Plate", // qaysi raqam auksionga qo‘yilgan
      required: true,
    },
    startingPrice: {
      type: Number,
      required: true,
    },
    currentPrice: {
      type: Number,
      default: 0,
    },
    highestBidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // eng yuqori pul tikkan foydalanuvchi
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open", // auksion ochiq yoki yopiq
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // auksionni yaratgan admin
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Auction", auctionSchema);
