import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { isLoggedIn, logout, getUsername } from "../utils/auth";

export default function Header() {
  const [logged, setLogged] = useState(() => isLoggedIn());
  const [username, setUsername] = useState(() =>
    isLoggedIn() ? getUsername() : ""
  );
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setLogged(false);
    setUsername("");
    navigate("/login");
  };

  //protected navigation
  const handleLyricsClick = () => {
    if (!isLoggedIn()) {
      navigate("/login");   //force login first
    } else {
      navigate("/lyrics");  //allow access
    }
  };

  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-xl font-semibold text-gray-800">
          LYrics
        </Link>

        {/* Nav Menu */}
        <nav className="flex items-center gap-6 text-gray-700 font-medium">

          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          {/*Lyrics Protected */}
          <button
            onClick={handleLyricsClick}
            className="hover:text-blue-600"
          >
            Lyrics
          </button>

          {!logged ? (
            <Link to="/login" className="text-green-700 hover:text-green-800">
              Log in
            </Link>
          ) : (
            <>

            {/* Logout */}
            <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700"
              >
                Logout
              </button>
              
              {/* Username */}
              <span className="text-gray-800 font-semibold">
                {`Hi, ${username}`}
              </span>

              
            </>
          )}

        </nav>

      </div>
    </header>
  );
}
