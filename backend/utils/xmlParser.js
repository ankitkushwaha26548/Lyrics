const fs = require("fs");
const path = require("path");
const xml2js = require("xml2js");

const xmlPath = path.join(__dirname, "../data/lyrics.xml");

exports.getLyrics = async () => {
  const xmlData = fs.readFileSync(xmlPath, "utf-8");
  const parser = new xml2js.Parser();
  return await parser.parseStringPromise(xmlData);
};

