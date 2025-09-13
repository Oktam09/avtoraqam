const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

if (!JWT_SECRET_KEY) {
  console.error(
    "Error: JWT_SECRET_KEY is not set in environment variables. Please set it to a secure value."
  );
  process.exit(1);
}

const authCtrl = {
  signup: async (req, res) => {
    try {
      const { username, password, email, bio, role, telegram } = req.body;

      if (!username || !password || !email) {
        return res
          .status(400)
          .json({ message: "Iltimos, barcha maydonlarni to'ldiring!" });
      }

      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({
          message: "Bunday username mavjud. Iltimos, boshqa username tanlang!",
        });
      }

      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({
          message:
            "Ushbu email ro'yxatdan o'tgan. Iltimos, boshqa email kiriting!",
        });
      }

      let cleanTelegram = null;
      if (telegram) {
        const tRaw = String(telegram).trim();
        cleanTelegram = tRaw.startsWith("@") ? tRaw.slice(1) : tRaw;

        const tgRegex = /^[A-Za-z0-9_]{5,32}$/;
        if (!tgRegex.test(cleanTelegram)) {
          return res.status(400).json({
            message:
              "Telegram username noto'g'ri formatda. (Faqat harflar, raqamlar va _ bo'lishi mumkin; uzunlik 5'32).",
          });
        }

        const existingTelegram = await User.findOne({ telegram: cleanTelegram });
        if (existingTelegram) {
          return res.status(400).json({
            message:
              "Ushbu Telegram username allaqachon boshqa foydalanuvchi tomonidan ishlatilgan!",
          });
        }
      }

      if (password.length < 4) {
        return res.status(400).json({
          message: "Parol kamida 4 ta belgidan iborat bo'lishi kerak!",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        username,
        password: hashedPassword,
        email,
        role: role || "user",
        bio,
        telegram: cleanTelegram,
      });
      await newUser.save();

      const token = jwt.sign(
        { id: newUser._id, role: newUser.role },
        JWT_SECRET_KEY,
        { expiresIn: "12h" }
      );

      const { password: _, ...userData } = newUser._doc;

      res.status(201).json({
        message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!",
        user: {
          ...userData,
          token,
        },
      });
    } catch (error) {
      console.error("Signup xatosi:", error);
      res.status(500).json({
        message: "Server xatosi. Iltimos, keyinroq urinib ko'ring.",
        error: error.message,
      });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email va parol kerak!" });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Parol noto'g'ri" });
      }

      const token = jwt.sign(
        { id: user._id, role: user.role },
        JWT_SECRET_KEY,
        { expiresIn: "7d" }
      );

      const { password: _, ...userData } = user._doc;

      res.status(200).json({
        message: "Muvaffaqiyatli tizimga kirdingiz",
        user: {
          ...userData,
          token,
        },
      });
    } catch (error) {
      console.error("Login xatosi:", error);
      res.status(500).json({
        message: "Server xatosi. Iltimos, keyinroq urinib ko'ring.",
        error: error.message,
      });
    }
  },
};

module.exports = authCtrl;
