const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("roomId");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    let { roomId, customerName, checkIn, checkOut } = req.body;

    roomId = roomId.trim();
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const existingBooking = await Booking.findOne({
      roomId: roomId,
      $or: [{ checkIn: { $lt: end }, checkOut: { $gt: start } }],
    });

    if (existingBooking) {
      return res
        .status(400)
        .json({ message: "HATA: Bu tarihlerde oda zaten dolu!" });
    }

    const newBooking = new Booking({ roomId, customerName, checkIn, checkOut });
    await newBooking.save();

    res
      .status(201)
      .json({ message: "Rezervasyon onaylandı!", booking: newBooking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/reset", async (req, res) => {
  try {
    await Booking.deleteMany({});
    res.json({ message: "Veritabanı temizlendi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);

    if (!deletedBooking) {
      return res
        .status(400)
        .json({ message: "Böyle bir rezervasyon bulunamadı!" });
    }

    res.json({ message: "Rezervasyon iptal edildi, oda boş!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
