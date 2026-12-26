import React from "react";
import { Menu, Search, ChevronDown, Bell } from "lucide-react";

export default function Header({ activePage = "Overview", onMenuClick }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile Menu Trigger & Page Title */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-800">
            {activePage}
          </h2>
          <p className="hidden sm:block text-xs text-slate-400 mt-0.5">
            Welcome To TechLearn Management System
          </p>
        </div>
      </div>

      {/* Right: Search, Notifications, & Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2.5 w-64">
          <Search size={18} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none px-3 text-sm w-full text-slate-700 placeholder:text-slate-400"
          />
        </div>

        <button
          type="button"
          className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-600"
          aria-label="Notifications"
        >
          <Bell size={21} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          {/* Avatar fallback until you add an image URL */}
          <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-semibold text-sm">
            A
          </div>

          <div className="hidden md:block">
            <h3 className="text-sm font-semibold text-slate-800">
              Admin User
            </h3>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={17} className="hidden md:block text-slate-400" />
        </div>
      </div>
    </header>
  );
}
