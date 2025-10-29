"use client";

import { X } from "lucide-react";

interface FeesDialogProps {
  onClose: () => void;
}

export default function FeesDialog({ onClose }: FeesDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 px-4">
      <div className="bg-white w-full max-w-md sm:max-w-sm md:max-w-lg rounded-lg shadow-lg p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Fees</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <p className="text-sm text-gray-500 mb-4">
          Add a new or existing fee.
        </p>

        <button className="w-full bg-[#53CFF0] text-black py-2 rounded-lg mb-4 hover:bg-sky-600 transition">
          Create new fee
        </button>

        <p className="text-sm text-gray-500 mb-1">
          Search fee
        </p>


        <input
          type="text"
          placeholder="Search Fee"
          className="w-full border rounded-lg p-2 mb-4 text-sm focus:ring-2 focus:ring-sky-500"
        />

        <div className="flex justify-between items-center border rounded-lg p-3 text-sm">
          <div>
            <p className="font-medium">Cleaning Fee</p>
            <p className="text-gray-500 mt-4">$20 Single charge Per stay</p>
          </div>
          <button className="text-black font-medium hover:text-sky-600 transition">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
