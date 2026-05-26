"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell, ChevronDown, X, Menu } from "lucide-react";

interface TopbarProps {
  onMenuClick?: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const [searchValue, setSearchValue] = useState<string>("");
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState<boolean>(false);
  const [userMenuOpen, setUserMenuOpen] = useState<boolean>(false);

  const mobileInputRef = useRef<HTMLInputElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Auto-focus mobile search input when drawer opens
  useEffect(() => {
    if (mobileSearchOpen) {
      setTimeout(() => mobileInputRef.current?.focus(), 50);
    }
  }, [mobileSearchOpen]);

  // Close user menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const clearSearch = () => setSearchValue("");

  return (
    <>
      <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="flex items-center justify-between px-3 sm:px-6 h-16 gap-2 sm:gap-4">

          {/* ── LEFT: Hamburger + Desktop Search ── */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">

            {/* Hamburger — mobile/tablet sidebar toggle */}
            <button
              onClick={onMenuClick}
              className="lg:hidden flex-shrink-0 p-2 rounded-lg text-gray-500
                         hover:bg-gray-100 active:bg-gray-200 transition-colors"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            {/* Desktop search bar — hidden on mobile */}
            <div
              className={`
                hidden sm:flex items-center gap-2 h-9 rounded-xl border bg-white
                transition-all duration-200 cursor-text
                ${searchFocused
                  ? "border-gray-300 shadow-sm ring-2 ring-gray-900/5 w-full max-w-xs"
                  : "border-gray-200 w-full max-w-[220px] md:max-w-[280px]"
                }
              `}
              onClick={() => document.getElementById("search-input")?.focus()}
            >
              <Search
                size={14}
                strokeWidth={2}
                className={`ml-3 flex-shrink-0 transition-colors ${
                  searchFocused ? "text-gray-600" : "text-gray-400"
                }`}
              />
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
              {searchValue ? (
                <button
                  onMouseDown={(e) => { e.preventDefault(); clearSearch(); }}
                  className="mr-2 p-0.5 rounded text-gray-400 hover:text-gray-600
                             hover:bg-gray-100 transition-colors"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              ) : (
                <kbd
                  className="hidden lg:flex items-center gap-0.5 mr-2.5 px-1.5 py-0.5
                             text-[11px] font-medium text-gray-400 bg-gray-50
                             border border-gray-200 rounded select-none pointer-events-none"
                >
                  <span className="text-[13px] leading-none">⌘</span>K
                </kbd>
              )}
            </div>
          </div>

          {/* ── RIGHT: Mobile search icon + Bell + Divider + User ── */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">

            {/* Mobile search toggle — visible only on mobile */}
            <button
              className="sm:hidden w-9 h-9 flex items-center justify-center rounded-lg
                         text-gray-500 hover:bg-gray-100 active:bg-gray-200 transition-colors"
              onClick={() => setMobileSearchOpen(true)}
              aria-label="Open search"
            >
              <Search size={18} strokeWidth={1.75} />
            </button>

            {/* Notification bell */}
            <button
              className="relative w-9 h-9 flex items-center justify-center rounded-lg
                         text-gray-500 hover:bg-gray-100 active:bg-gray-200 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={18} strokeWidth={1.75} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white" />
            </button>

            {/* Divider — tablet and up */}
            <div className="hidden sm:block w-px h-5 bg-gray-200 mx-1" />

            {/* User profile button */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2 py-1 pl-1 pr-2 rounded-xl
                           hover:bg-gray-100 active:bg-gray-200 transition-colors group"
                aria-label="User menu"
                aria-expanded={userMenuOpen}
              >
                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center
                              text-xs font-bold text-white ring-2 ring-gray-200"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                >
                  ST
                </div>

                {/* Name + email — sm and up */}
                <div className="hidden sm:flex flex-col items-start leading-none">
                  <span className="text-[13px] font-semibold text-gray-900 whitespace-nowrap">
                    Samuel Tomisin
                  </span>
                  <span className="text-[11px] text-gray-400 mt-[3px] whitespace-nowrap">
                    samueltomisin01@gmail.com
                  </span>
                </div>

                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className={`hidden sm:block text-gray-400 group-hover:text-gray-600
                              transition-transform duration-200 ml-0.5
                              ${userMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown menu */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100
                                rounded-2xl shadow-lg shadow-gray-200/80 py-1.5 z-50
                                animate-in fade-in slide-in-from-top-1 duration-150">
                  {/* Mobile-only user info at top of dropdown */}
                  <div className="sm:hidden px-4 py-2.5 border-b border-gray-100 mb-1">
                    <p className="text-[13px] font-semibold text-gray-900">Samuel Tomisin</p>
                    <p className="text-[11px] text-gray-400 truncate">samueltomisin01@gmail.com</p>
                  </div>
                  {["Profile", "Settings", "Help"].map((item) => (
                    <button
                      key={item}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700
                                 hover:bg-gray-50 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-red-500
                                 hover:bg-red-50 transition-colors"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── MOBILE SEARCH OVERLAY ── */}
      {mobileSearchOpen && (
        <div className="sm:hidden fixed inset-0 z-50 bg-white flex flex-col">
          {/* Search bar row */}
          <div className="flex items-center gap-2 px-3 h-16 border-b border-gray-100">
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              ref={mobileInputRef}
              type="text"
              placeholder="Search anything..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="flex-1 bg-transparent text-sm text-gray-800
                         placeholder:text-gray-400 outline-none"
            />
            {searchValue ? (
              <button
                onClick={clearSearch}
                className="p-1 rounded text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Clear"
              >
                <X size={16} />
              </button>
            ) : null}
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="ml-1 px-3 py-1.5 text-sm font-medium text-gray-600
                         hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
          </div>

          {/* Search suggestions / empty state */}
          <div className="flex-1 flex flex-col items-center justify-center gap-2 text-gray-400 select-none">
            <Search size={36} strokeWidth={1} />
            <p className="text-sm">
              {searchValue ? `Searching for "${searchValue}"…` : "Type to search"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}