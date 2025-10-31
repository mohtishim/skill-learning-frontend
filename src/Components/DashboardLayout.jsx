import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  HiMenuAlt3,
  HiX,
  HiBookOpen,
  HiOutlineLogout,
} from "react-icons/hi";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { LuTarget } from "react-icons/lu";
import { FaRegChartBar } from "react-icons/fa";

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: <TbLayoutDashboardFilled size={20} /> },
    { path: "/skill", label: "Skills", icon: <LuTarget size={20} /> },
    { path: "/logs", label: "Learning Log", icon: <HiBookOpen size={20} /> },
    { path: "/analytics", label: "Analytics", icon: <FaRegChartBar size={20} /> },
  ];

  return (
    <div className="h-screen flex bg-gray-100 text-gray-900 transition-colors duration-300">
      {/* Sidebar (Desktop) */}
      <aside
        className="hidden lg:flex flex-col w-64 h-full border-r border-gray-200 bg-white text-gray-900"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-300 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl">
            🎯
          </div>
          <div>
            <h1 className="font-bold text-lg">SkillTracker</h1>
            <p className="text-xs opacity-70">Learning Journal</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 w-full px-4 py-2 rounded-lg transition 
                ${isActive ? "bg-indigo-500 text-white" : "hover:bg-gray-100"}`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-300">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-500 hover:bg-red-100 transition"
          >
            <HiOutlineLogout /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Mobile Sidebar */}
      <aside
        className={`fixed z-50 top-0 left-0 h-screen w-64 border-r border-gray-200 bg-white text-gray-900 transform transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex justify-between items-center border-b border-gray-300">
          <div className="font-bold text-lg">SkillTracker</div>
          <button onClick={() => setIsOpen(false)}>
            <HiX size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition 
                ${isActive ? "bg-indigo-500 text-white" : "hover:bg-gray-100"}`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-300">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-500 hover:bg-red-100 transition"
          >
            <HiOutlineLogout /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-full p-6 bg-gray-50 text-gray-900 transition-colors duration-300">
        {/* Mobile Top Bar */}
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <button onClick={() => setIsOpen(true)}>
            <HiMenuAlt3 size={28} />
          </button>
          <h1 className="font-semibold text-lg">Dashboard</h1>
          <div className="w-6"></div>
        </div>

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
