const mongoose = require("mongoose");

const plateSchema = new mongoose.Schema(
  {
    plateNumber: { type: String, required: true, unique: true },
    lotNumber: { type: Number, required: true },
    category: { type: String, enum: ["Физ.лицо", "Юр.лицо"], default: "Физ.лицо" },
    startingPrice: { type: Number, required: true },
    currentPrice: { type: Number, default: 0 },
    endDate: { type: Date, required: true },
    region: { type: String, required: true },
    status: { type: String, enum: ["open", "closed"], default: "open" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plate", plateSchema);
