const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PORT = process.env.PORT || 5000;



require("dotenv").config();


const authRoutes = require("./routes/authRoutes");
const lyricsRoutes = require("./routes/lyricsRoutes");




const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://lyricsfine.netlify.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));



app.use("/api/auth", authRoutes);
app.use("/api/lyrics", lyricsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Lyrics API is running" });
});



app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
