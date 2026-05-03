/**
 * components/layout/Layout.jsx
 * Combines Navbar + Sidebar + main content area.
 * All authenticated pages are wrapped in this.
 */
import { useState } from "react";
import { Navbar }  from "./Navbar";
import { Sidebar } from "./Sidebar";
import { Outlet }  from "react-router-dom";

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content — scrollable */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* React Router renders the matched child page here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
