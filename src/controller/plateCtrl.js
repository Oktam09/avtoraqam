const Plate = require("../model/plateModel");

const plateCtrl = {
  createPlate: async (req, res) => {
    try {
      const { plateNumber, lotNumber, category, startingPrice, endDate, region } = req.body;

      const plate = new Plate({
        plateNumber,
        lotNumber,
        category,
        startingPrice,
        currentPrice: startingPrice,
        endDate,
        region,
      });

      await plate.save();
      res.status(201).json({ message: "Plate card yaratildi", plate });
    } catch (error) {
      res.status(500).json({ message: "Plate yaratishda xato", error: error.message });
    }
  },

  getPlates: async (req, res) => {
    try {
      const plates = await Plate.find().sort({ endDate: 1 });
      res.status(200).json(plates);
    } catch (error) {
      res.status(500).json({ message: "Plate olishda xato", error: error.message });
    }
  },

  getPlateById: async (req, res) => {
    try {
      const plate = await Plate.findById(req.params.id);
      if (!plate) return res.status(404).json({ message: "Plate topilmadi" });
      res.status(200).json(plate);
    } catch (error) {
      res.status(500).json({ message: "Plate olishda xato", error: error.message });
    }
  },

  getOne: async (req, res) => {
    try {
      const { plateNumber, region } = req.query;

      let filter = {};
      if (plateNumber) filter.plateNumber = plateNumber;
      if (region) filter.region = region;

      const plate = await Plate.findOne(filter);
      if (!plate) return res.status(404).json({ message: "Plate topilmadi" });

      res.status(200).json(plate);
    } catch (error) {
      res.status(500).json({ message: "Plate filter bo'yicha olishda xato", error: error.message });
    }
  },

  deletePlate: async (req, res) => {
    try {
      await Plate.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Plate o'chirildi" });
    } catch (error) {
      res.status(500).json({ message: "Plate o'chirishda xato", error: error.message });
    }
  },
};

module.exports = plateCtrl;
