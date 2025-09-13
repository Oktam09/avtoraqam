const Car = require("../model/CarModel");

exports.createCar = async (req, res) => {
  try {
    const { brand, model, year, color } = req.body;

    if (!brand || !model || !year) {
      return res.status(400).json({ message: "Barcha maydonlarni to'ldiring!" });
    }

    const car = await Car.create({
      brand,
      model,
      year,
      color,
      owner: req.user.id,
    });

    res.status(201).json({ message: "Mashina qo'shildi", car });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

exports.getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });
    res.status(200).json({ cars });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find().populate("owner", "username email");
    res.status(200).json({ cars });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const { carId } = req.params;
    const car = await Car.findById(carId);

    if (!car) {
      return res.status(404).json({ message: "Mashina topilmadi" });
    }

    if (car.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: "Siz faqat o'z mashinangizni o'chira olasiz" });
    }

    await car.deleteOne();
    res.status(200).json({ message: "Mashina o'chirildi" });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};
