import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-pink-400 border-b-2 border-pink-400"
      : "text-gray-300 hover:text-white";

  return (
    <nav className="bg-gray-900 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-white">🎵 LyricsFinder</h1>

      <div className="space-x-6">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/lyrics" className={linkClass}>
          Lyrics
        </NavLink>
        <NavLink to="/login" className={linkClass}>
          Login
        </NavLink>
      </div>
    </nav>
  );
}
