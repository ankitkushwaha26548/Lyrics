import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function SongDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.song) {
    return (
      <div className="p-10 text-center">
        <p>Song not found</p>
        <button onClick={() => navigate("/lyrics")} className="text-blue-600">
          Go Back
        </button>
      </div>
    );
  }

  const { song } = state;

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-md border">

          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {song.title[0]}
          </h2>

          <p className="text-gray-500 mb-4">
            {song.artist[0]}
          </p>

          <div className="border-t pt-4">
            <p className="whitespace-pre-line text-gray-700 text-sm leading-relaxed">
              {song.lyrics[0]}
            </p>
          </div>

          <button
            onClick={() => navigate("/lyrics")}
            className="mt-6 text-blue-600 hover:underline"
          >
            ← Back to Lyrics
          </button>

        </div>
      </main>
    </>
  );
}
