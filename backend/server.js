const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const PORT = process.env.PORT || 5000;



require("dotenv").config();


const authRoutes = require("./routes/authRoutes");
const lyricsRoutes = require("./routes/lyricsRoutes");




const app = express();
app.use(cors());

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));



app.use("/api/auth", authRoutes);
app.use("/api/lyrics", lyricsRoutes);



app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
