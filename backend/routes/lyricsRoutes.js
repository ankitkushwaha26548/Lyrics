const express = require("express");
const router = express.Router();
const { getAllLyrics, searchLyrics } = require("../controllers/lyricsController");

//Get all lyrics
router.get("/", getAllLyrics);

//Search lyrics
router.get("/search", searchLyrics);

module.exports = router;
