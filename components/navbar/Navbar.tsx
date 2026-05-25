"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  Menu,
  User,
  Heart,
} from "lucide-react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(2);

  return (
    <header className="sticky w-full top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <div className="w-full max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-15 py-2">

          {/* Left */}
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition">
              <Menu size={24} />
            </button>

            <Link
              href="/"
              className="text-3xl font-extrabold tracking-wider bg-gradient-to-r from-black to-gray-500 bg-clip-text text-transparent"
            >
              LUXE
            </Link>

            <nav className="hidden lg:flex items-center gap-8 ml-10">
              {["New Arrivals", "Men", "Women", "Sale"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="relative text-gray-700 font-medium hover:text-black transition group"
                >
                  {item}

                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-full border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black transition"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">

            <button className="p-3 rounded-full hover:bg-gray-100 transition">
              <Heart size={22} />
            </button>

            <button className="p-3 rounded-full hover:bg-gray-100 transition">
              <User size={22} />
            </button>

            <button className="relative p-3 rounded-full hover:bg-gray-100 transition">
              <ShoppingCart size={22} />

              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-11 pr-4 rounded-full border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>
      </div>
    </header>
  );
}