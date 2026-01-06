import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { authAPI } from "../services/api";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await authAPI.getUser();
          setUser(userData);
        } catch (error) {
          // Token invalid, user will be redirected by ProtectedRoute
        }
      }
    };

    checkUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = "/login";
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold hover:text-blue-200 transition-colors">
          StudyBuddy 📚
        </NavLink>
        <div className="flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium hover:text-blue-200 transition-colors ${
                isActive ? 'text-blue-200 border-b-2 border-blue-200' : ''
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/profiles"
            className={({ isActive }) =>
              `font-medium hover:text-blue-200 transition-colors ${
                isActive ? 'text-blue-200 border-b-2 border-blue-200' : ''
              }`
            }
          >
            Profiles
          </NavLink>
          <NavLink
            to="/profiles/new"
            className={({ isActive }) =>
              `font-medium hover:text-blue-200 transition-colors ${
                isActive ? 'text-blue-200 border-b-2 border-blue-200' : ''
              }`
            }
          >
            Create Profile
          </NavLink>
          <NavLink
            to="/matches"
            className={({ isActive }) =>
              `font-medium hover:text-blue-200 transition-colors ${
                isActive ? 'text-blue-200 border-b-2 border-blue-200' : ''
              }`
            }
          >
            Matches
          </NavLink>
          <NavLink
            to="/study-groups"
            className={({ isActive }) =>
              `font-medium hover:text-blue-200 transition-colors ${
                isActive ? 'text-blue-200 border-b-2 border-blue-200' : ''
              }`
            }
          >
            Study Groups
          </NavLink>
          {user && (
            <div className="flex items-center gap-4 ml-6">
              <span className="text-sm">Welcome, {user.username}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}