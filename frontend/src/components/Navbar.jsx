import { Link, NavLink } from "react-router-dom";
import { User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-black border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/events"
            className="text-white text-xl font-bold tracking-wide"
          >
            EventBook
          </Link>
          <div className="flex items-center gap-6">
            <NavLink
              to="/events"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`
              }
            >
              Events
            </NavLink>

            {user ? (
              <>
                <div className="flex items-center gap-2">
                  <User size={20} className="text-zinc-400" />

                  <span className="text-sm text-white">{user.name}</span>
                </div>

                <button
                  onClick={logout}
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`
                  }
                >
                  Login
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
