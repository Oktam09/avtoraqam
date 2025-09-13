const mongoose = require("mongoose");

const plateSchema = new mongoose.Schema(
  {
    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
      required: true,
    },
    plateNumber: {
      type: String,
      unique: true,
      required: true,
      match: /^[0-9]{2}[A-Z]{1,3}[0-9]{3}$/,
    },
    issuedDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plate", plateSchema);
