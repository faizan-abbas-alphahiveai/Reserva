"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
interface Rental {
  id: string;
  title: string;
  description: string;
  image: string;
}

const rentals: Rental[] = Array(9).fill({
  id: "123456789",
  title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  image: "/images/rentals.png", // Place a sample image in /public folder
});

export default function RentalsPage() {
  const [search, setSearch] = useState("");
   const [rentalType, setRentalType] = useState("All listings");
  const [sortOption, setSortOption] = useState("Sort by default");

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Listings</h1>
          <button className="text-gray-600 text-sm mt-1">Create</button>
        </div>
        <Link href="/admin/rentals/overview">
        <button className="px-4 py-2 bg-[#53CFF0] hover:bg-[#53CFF0] text-black rounded-md">
          Create Listing
        </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Search Listings"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-md px-3 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <div className="flex gap-3 w-full md:w-auto">
      {/* Rentals Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center justify-between w-full md:w-auto border rounded-full px-4 py-2 text-gray-600 cursor-pointer hover:bg-gray-50 transition">
            {rentalType}
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Select listings</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setRentalType("All rentals")}>
            All listings
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRentalType("Available")}>
            Available
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRentalType("Booked")}>
            Booked
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRentalType("Archived")}>
            Archived
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Sort Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center justify-between w-full md:w-auto border rounded-full px-4 py-2 text-gray-600 cursor-pointer hover:bg-gray-50 transition">
            {sortOption}
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setSortOption("Sort by default")}>
            Sort by default
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortOption("Newest first")}>
            Newest first
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortOption("Oldest first")}>
            Oldest first
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortOption("Alphabetical")}>
            Alphabetical
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rentals.map((rental, index) => (
          <div
            key={index}
            className="border rounded-lg overflow-hidden shadow-sm bg-white p-4 hover:shadow-md transition"
          >
            <img
              src={rental.image}
              alt={rental.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="p-4">
              <p className="text-sm text-gray-700 mb-1">{rental.description}</p>
              <p className="text-xs text-gray-500">ID: {rental.id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
