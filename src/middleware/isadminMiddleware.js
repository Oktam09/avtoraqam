const isAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Foydalanuvchi aniqlanmadi" });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: " Sizda admin huquqi yoq!" });
    }

    next();
  } catch (error) {
    console.error("isAdmin middleware xatosi:", error);
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

module.exports = isAdmin;
