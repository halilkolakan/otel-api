require("dotenv").config();
const authRoutes = require("./routes/auth");
const express = require("express");
const mongoose = require("mongoose");

const roomRoutes = require("./routes/rooms");
const bookingRoutes = require("./routes/bookings");

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Veritabanına Bağlanıldı"))
  .catch((err) => console.error("Bağlantı Hatası:", err));

app.use("/rooms", roomRoutes);
app.use("/bookings", bookingRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor...`);
});
