const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ["Single", "Double", "Suite", "King Suite"],
      required: true,
    },

    price: {
      type: String,
      required: true,
    },

    isClean: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
