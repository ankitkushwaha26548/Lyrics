import { useEffect, useState } from "react";
import { isLoggedIn } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import API from "../api/api";

export default function Lyrics() {
  const navigate = useNavigate();

  const [songs, setSongs] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchArtist, setSearchArtist] = useState("");
  const [filtered, setFiltered] = useState([]);

  //Protect  to page
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
    }
  }, [navigate]);

  //Load lyrics
  useEffect(() => {
    API.get("/lyrics").then((res) => {
      setSongs(res.data);
      setFiltered(res.data);
    });
  }, []);

  const search = () => {
    const result = songs.filter((song) => {
      const title = song.title[0].toLowerCase();
      const artist = song.artist[0].toLowerCase();

      return (
        title.includes(searchTitle.toLowerCase()) &&
        artist.includes(searchArtist.toLowerCase())
      );
    });

    setFiltered(result);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="max-w-5xl mx-auto">

          {/* SEARCH */}
          <div className="bg-white p-6 rounded-md border mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Search Lyrics
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
              <input
                className="border rounded-md px-3 py-2"
                placeholder="Song title"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />

              <input
                className="border rounded-md px-3 py-2"
                placeholder="Artist name"
                value={searchArtist}
                onChange={(e) => setSearchArtist(e.target.value)}
              />

              <button
                onClick={search}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-4"
              >
                Search
              </button>
            </div>
          </div>


        {/* SONG CARDS */}
        <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((song, index) => (
              <div
                key={index}
                onClick={() => navigate(`/song/${index}`, { state: { song } })}
                className="cursor-pointer bg-white p-5 rounded-md border hover:shadow-md transition"
              >
                <h3 className="font-semibold text-gray-800">
                  {song.title[0]}
                </h3>
                <p className="text-sm text-gray-500">
                  {song.artist[0]}
                </p>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {song.lyrics[0].slice(0, 100)}...
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}
