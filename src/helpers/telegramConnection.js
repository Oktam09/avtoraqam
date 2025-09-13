const TelegramBot = require("node-telegram-bot-api");
const User = require("../model/userModel");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

// Botni yaratish
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: false });

/**
 * Auction g'olibiga habar yuborish
 * @param {String} userId
 * @param {String} plateNumber
 */
const notifyAuctionWinner = async (userId, plateNumber) => {
  try {
    const user = await User.findById(userId);

    if (!user || (!user.telegramChatId && !user.telegramUsername)) {
      console.log("❌ Telegram username yoki chatId topilmadi");
      return;
    }

    const message = `🎉 Tabriklaymiz, ${user.username}!\n` +
                    `🏆 Siz ${plateNumber} raqamli plate auksionini yutib oldingiz!\n` +
                    `⏳ Iltimos, 15 kun ichida olib keting.`;

    await bot.sendMessage(user.telegramChatId || user.telegramUsername, message);
    console.log(`✅ Auction g'olibiga xabar yuborildi: ${user.username}`);
  } catch (error) {
    console.error("❌ Auction xabar yuborishda xato:", error.message);
  }
};

/**
 * Plate sotib oluvchiga habar yuborish
 * @param {String} userId
 * @param {String} plateNumber
 */
const notifyPlateBuyer = async (userId, plateNumber) => {
  try {
    const user = await User.findById(userId);

    if (!user || (!user.telegramChatId && !user.telegramUsername)) {
      console.log("❌ Telegram username yoki chatId topilmadi");
      return;
    }

    const message = `👋 Salom, ${user.username}!\n` +
                    `🛒 Siz ${plateNumber} raqamli plate ni muvaffaqiyatli sotib oldingiz.\n` +
                    `✅ Uni bugungi kundan boshlab ishlatishingiz mumkin.`;

    await bot.sendMessage(user.telegramChatId || user.telegramUsername, message);
    console.log(`✅ Plate sotib oluvchiga xabar yuborildi: ${user.username}`);
  } catch (error) {
    console.error("❌ Plate xabar yuborishda xato:", error.message);
  }
};

module.exports = {
  notifyAuctionWinner,
  notifyPlateBuyer,
};
