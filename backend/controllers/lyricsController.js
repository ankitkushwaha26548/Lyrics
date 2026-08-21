const { getLyrics } = require("../utils/xmlParser");

//get all lyrics
exports.getAllLyrics = async (req, res) => {
  try {
    const data = await getLyrics();
    res.json(data.lyricsCollection.song || []);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lyrics" });
  }
};


//search lyrics
exports.searchLyrics = async (req, res) => {
  try {
    const { song, artist } = req.query;

    if (!song || !artist) {
      return res.status(400).json({ message: "Song and artist are required" });
    }

    const data = await getLyrics();
    const songs = data.lyricsCollection.song || [];

    const found = songs.find(
      s =>
        s.title?.[0]?.toLowerCase().includes(song.toLowerCase()) &&
        s.artist?.[0]?.toLowerCase().includes(artist.toLowerCase())
    );

    if (found) {
      return res.json({
        song: found.title?.[0],
        artist: found.artist?.[0],
        lyrics: found.lyrics?.[0],
        albumArt: found.albumArt?.[0] || "https://via.placeholder.com/150"
      });
    }

    res.json({
      song,
      artist,
      lyrics: "Lyrics not found in database",
      albumArt: "https://via.placeholder.com/150"
    });

  } catch (err) {
    res.status(500).json({
      message: "Search failed",
      song: req.query.song,
      artist: req.query.artist,
      lyrics: "Error fetching lyrics",
      albumArt: "https://via.placeholder.com/150"
    });
  }
};
