"use client";

import { useState } from "react";
import { Search, Bell, ChevronDown, X, Menu } from "lucide-react";

interface TopbarProps {
  onMenuClick?: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 h-[64px] gap-4">

        {/* ── LEFT: Hamburger (mobile) + Search ── */}
        <div className="flex items-center gap-3 flex-1">

          {/* Hamburger — mobile only */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          {/* Search bar */}
          <div
            className={`
              flex items-center gap-2 h-9 rounded-lg border bg-white
              transition-all duration-200 cursor-text
              ${searchFocused
                ? "border-gray-300 shadow-sm ring-2 ring-gray-900/5 w-full max-w-[320px]"
                : "border-gray-200 w-full max-w-[260px]"
              }
            `}
            onClick={() => document.getElementById("search-input")?.focus()}
          >
            {/* Search icon */}
            <Search
              size={14}
              strokeWidth={2}
              className={`ml-3 flex-shrink-0 transition-colors ${
                searchFocused ? "text-gray-600" : "text-gray-400"
              }`}
            />

            {/* Input */}
            <input
              id="search-input"
              type="text"
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="flex-1 bg-transparent text-sm text-gray-700
                         placeholder:text-gray-400 outline-none min-w-0"
            />

            {/* Clear button — only when there's text */}
            {searchValue ? (
              <button
                onMouseDown={(e) => { e.preventDefault(); setSearchValue(""); }}
                className="mr-2 p-0.5 rounded text-gray-400 hover:text-gray-600
                           hover:bg-gray-100 transition-colors"
              >
                <X size={13} />
              </button>
            ) : (
              /* ⌘K badge */
              <kbd
                className="hidden sm:flex items-center gap-0.5 mr-2.5 px-1.5 py-0.5
                           text-[11px] font-medium text-gray-400 bg-gray-50
                           border border-gray-200 rounded select-none pointer-events-none"
              >
                <span className="text-[13px] leading-none">⌘</span>K
              </kbd>
            )}
          </div>
        </div>

        {/* ── RIGHT: Bell + Divider + User ── */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Notification bell */}
          <button
            className="relative w-9 h-9 flex items-center justify-center rounded-lg
                       text-gray-500 hover:bg-gray-100 active:bg-gray-200 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} strokeWidth={1.75} />
            {/* Red dot */}
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
          </button>

          {/* Vertical divider */}
          <div className="hidden sm:block w-px h-5 bg-gray-200 mx-1" />

          {/* User profile */}
          <button
            className="flex items-center gap-2 py-1 pl-1 pr-2 rounded-lg
                       hover:bg-gray-100 active:bg-gray-200 transition-colors group"
            aria-label="User menu"
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0
                            ring-2 ring-gray-200">
              <img
                src="https://i.pravatar.cc/150?img=52"
                alt="Cooper Vaccaro"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name + email — hidden on mobile */}
            <div className="hidden sm:flex flex-col items-start leading-none">
              <span className="text-[13px] font-semibold text-gray-900">
                Cooper Vaccaro
              </span>
              <span className="text-[11px] text-gray-400 mt-[3px]">
                coopervacc@gmail.com
              </span>
            </div>

            {/* Chevron */}
            <ChevronDown
              size={14}
              strokeWidth={2}
              className="hidden sm:block text-gray-400
                         group-hover:text-gray-600 transition-colors ml-0.5"
            />
          </button>
        </div>

      </div>
    </header>
  );
}