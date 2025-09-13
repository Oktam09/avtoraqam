// const User = require("../model/userModel");
// const Auction = require("../model/auktionModel");
// const Plate = require("../model/plateModel");
// const Car = require("../model/CarModel");

// const adminCtrl = {
//   // 📊 Statistika olish
//   getStats: async (req, res) => {
//     try {
//       const totalUsers = await User.countDocuments();
//       const totalPlates = await Plate.countDocuments();
//       const totalCars = await Car.countDocuments();
//       const totalAuctions = await Auction.countDocuments();

//       const topPlates = await Auction.find()
//         .sort({ currentPrice: -1 })
//         .limit(10)
//         .populate("plate", "plateNumber")
//         .populate("highestBidder", "username");

//       res.status(200).json({
//         stats: {
//           totalUsers,
//           totalPlates,
//           totalCars,
//           totalAuctions,
//         },
//         topPlates,
//       });
//     } catch (error) {
//       console.error("Admin statistik xato:", error);
//       res.status(500).json({ message: "Server xatosi", error: error.message });
//     }
//   },

//   // 👥 Barcha userlarni olish
//   getUsers: async (req, res) => {
//     try {
//       const users = await User.find().select("-password");
//       res.status(200).json(users);
//     } catch (error) {
//       res.status(500).json({ message: "Userlarni olishda xato", error: error.message });
//     }
//   },

//   // ❌ Userni o‘chirish
//   deleteUser: async (req, res) => {
//     try {
//       const { id } = req.params;
//       await User.findByIdAndDelete(id);
//       res.status(200).json({ message: "User o'chirildi" });
//     } catch (error) {
//       res.status(500).json({ message: "Userni o'chirishda xato", error: error.message });
//     }
//   },

//   // ✏️ Userni yangilash
//   updateUser: async (req, res) => {
//     try {
//       const { id } = req.params;
//       const updates = req.body;

//       const user = await User.findByIdAndUpdate(id, updates, { new: true }).select("-password");
//       if (!user) {
//         return res.status(404).json({ message: "User topilmadi" });
//       }

//       res.status(200).json({ message: "User yangilandi", user });
//     } catch (error) {
//       res.status(500).json({ message: "Userni yangilashda xato", error: error.message });
//     }
//   },

//   // ✅ Plate tasdiqlash
//   approvePlate: async (req, res) => {
//     try {
//       const { id } = req.params;
//       const plate = await Plate.findByIdAndUpdate(
//         id,
//         { status: "approved" },
//         { new: true }
//       );
//       res.status(200).json({ message: "Plate tasdiqlandi", plate });
//     } catch (error) {
//       res.status(500).json({ message: "Plate tasdiqlashda xato", error: error.message });
//     }
//   },

//   // ✏️ Plate yangilash
//   updatePlate: async (req, res) => {
//     try {
//       const { id } = req.params;
//       const updates = req.body;

//       const plate = await Plate.findByIdAndUpdate(id, updates, { new: true });
//       if (!plate) {
//         return res.status(404).json({ message: "Plate topilmadi" });
//       }

//       res.status(200).json({ message: "Plate yangilandi", plate });
//     } catch (error) {
//       res.status(500).json({ message: "Plate yangilashda xato", error: error.message });
//     }
//   },

//   // ✏️ Car yangilash
//   updateCar: async (req, res) => {
//     try {
//       const { id } = req.params;
//       const updates = req.body;

//       const car = await Car.findByIdAndUpdate(id, updates, { new: true });
//       if (!car) {
//         return res.status(404).json({ message: "Car topilmadi" });
//       }

//       res.status(200).json({ message: "Car yangilandi", car });
//     } catch (error) {
//       res.status(500).json({ message: "Car yangilashda xato", error: error.message });
//     }
//   },
// };

// module.exports = adminCtrl;
