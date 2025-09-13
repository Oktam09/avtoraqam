const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    bio: {
      type: String,
    },
    telegram: {
      type: String, // yoki Number agar ID saqlamoqchi bo‘lsang
      unique: true,
      sparse: true, // hamma foydalanuvchilarda bo‘lishi shart emas
    },
    telegramChatId: {
      type: String,
      required: false, // hamma foydalanuvchilarda bo‘lishi shart emas
    },

    avatar: {
      type: Object,
      default: {
        public_id: "",
        url: "",
      },
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    balance: {
      type: Number,
      default: 10000, // yangi userga beriladigan feyk pul
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
