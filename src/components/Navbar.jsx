import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/authContext";
import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("");

  if (!isAuthenticated) return null;

  const handleLogout = async () => {
    await axios.post("http://localhost:3000/users/logout", {}, { withCredentials: true });
    setIsAuthenticated(false);
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?query=${encodeURIComponent(search)}`);
    }
  };

  return (
    <nav className="bg-gray-50 dark:bg-gray-800 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse select-none">
          <span className="text-3xl">🐾</span>
          <span className="self-center text-2xl font-extrabold whitespace-nowrap dark:text-white tracking-wide">Cracki</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/home" className="font-semibold text-blue-700 hover:underline">Home</Link>
          <Link to="/profile" className="font-semibold text-blue-700 hover:underline">Profile</Link>
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search users..."
              className="px-3 py-1 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 text-white"
            />
            <button type="submit" className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">Search</button>
          </form>
          <button
            onClick={handleLogout}
            className="ml-2 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition font-semibold text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
