/**
 * components/layout/Navbar.jsx
 * Top navigation bar with user info and logout.
 */
import { Shield, Bell, LogOut, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="h-14 bg-gray-950 border-b border-gray-800 flex items-center px-4 gap-4 sticky top-0 z-30">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden text-gray-500 hover:text-green-400 transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Brand */}
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-green-400" />
        <span className="font-display text-sm font-bold text-green-400 hidden sm:block tracking-widest">
          CYBERWATCH
        </span>
      </div>

      {/* Status bar */}
      <div className="hidden md:flex items-center gap-1 ml-4">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-gray-600 text-xs font-mono">System Secure</span>
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-3">
        <button className="relative text-gray-600 hover:text-yellow-400 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px]
                           flex items-center justify-center text-white font-bold">
            3
          </span>
        </button>

        <div className="flex items-center gap-2 border-l border-gray-800 pl-3">
          <div className="w-7 h-7 rounded-full bg-green-400 bg-opacity-20 border border-green-400
                          border-opacity-30 flex items-center justify-center">
            <span className="text-green-400 text-xs font-mono font-bold">
              {user?.name?.[0] ?? "U"}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-gray-300 text-xs font-mono leading-tight">{user?.name}</p>
            <p className="text-gray-600 text-[10px] font-mono">{user?.role}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="text-gray-600 hover:text-red-400 transition-colors ml-1"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
