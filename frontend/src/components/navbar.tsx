"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";

interface NavbarProps {
  onSearch: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <nav className=" text-white px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">
        {/* Left Logo */}
        <div className="text-2xl font-bold tracking-wide cursor-pointer">
          Ranko
        </div>

        {/* Right Search Bar */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <Input
            type="text"
            placeholder="Search videos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-lg flex items-center"
          >
            <Search size={18} className="mr-1" /> Search
          </button>
        </form>
      </div>
    </nav>
  );
}
