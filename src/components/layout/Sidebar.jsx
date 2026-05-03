/**
 * components/layout/Sidebar.jsx
 * Left navigation sidebar with links to all pages.
 */
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Bug, Wrench, X, Shield,
  ChevronRight
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard",       icon: LayoutDashboard },
  { to: "/threats",   label: "Threat Explorer", icon: Bug },
  { to: "/tools",     label: "Security Tools",  icon: Wrench },
];

export function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Backdrop (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-56 bg-gray-950 border-r border-gray-800
                   flex flex-col z-30 transform transition-transform duration-300
                   ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static`}
      >
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="font-display text-xs font-bold text-green-400 tracking-widest">
              CYBERWATCH
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-gray-600 hover:text-gray-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <p className="text-gray-700 text-[10px] font-mono uppercase tracking-widest px-2 pt-2 pb-1">
            Navigation
          </p>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded font-mono text-sm transition-all duration-150 group
                 ${isActive
                   ? "bg-green-400 bg-opacity-10 text-green-400 border border-green-400 border-opacity-20"
                   : "text-gray-500 hover:text-gray-200 hover:bg-gray-900"
                 }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800">
          <p className="text-gray-700 text-[10px] font-mono text-center">
            v1.0.0 — Capstone 2024
          </p>
        </div>
      </aside>
    </>
  );
}
