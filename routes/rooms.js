const express = require("express");
const router = express.Router();
const Room = require("../models/Room");
const checkAuth = require("../middleware/authMiddleware");

router.get("/", async (req, res) => {
  try {
    let filter = {};

    if (req.query.min) {
      filter.price = { $gte: req.query.min };
    }

    if (req.query.max) {
      if (!filter.price) filter.price = {};
      filter.price.$lte = req.query.max;
    }

    if (req.query.type) {
      filter.type = req.query.type;
    }

    const rooms = await Room.find(filter);
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", checkAuth, async (req, res) => {
  try {
    const newRoom = new Room(req.body);
    await newRoom.save();
    res.status(201).json({ message: "Oda Başarıyla eklendi", room: newRoom });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", checkAuth, async (req, res) => {
  try {
    const deletedRoom = await Room.findByIdAndDelete(req.params.id);

    if (!deletedRoom) {
      return res.status(404).json({ message: "Oda bulunamadı!" });
    }

    res.json({ message: "Oda başarıyla silindi!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id", checkAuth, async (req, res) => {
  try {
    const updatedRoom = await Room.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updatedRoom) {
      return res.status(404).json({ message: "Oda bulunamadı!" });
    }
    res.json({ message: "Oda başarıyla güncellendi!", room: updatedRoom });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
