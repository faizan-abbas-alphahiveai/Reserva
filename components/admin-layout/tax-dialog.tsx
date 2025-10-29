"use client";

import { X } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"; // ← import from shadcn/ui

interface TaxDialogProps {
  onClose: () => void;
}

export default function TaxDialog({ onClose }: TaxDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 px-4">
      <div className="bg-white w-full max-w-md sm:max-w-sm md:max-w-lg rounded-lg shadow-lg p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Sales tax / VAT</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <p className="text-sm text-gray-500 mb-4">
          Explain how guest can reach your rental
        </p>

        <div className="space-y-4">
          {/* Percent Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Percent
            </label>
            <input
              type="number"
              defaultValue="0.00"
              className="w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Shadcn Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tax Option
            </label>
            <Select>
              <SelectTrigger className="w-full border text-sm">
                <SelectValue placeholder="Select VAT option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="includes">
                  Price includes sales tax / VAT
                </SelectItem>
                <SelectItem value="excludes">
                  Price excludes sales tax / VAT
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center mt-6 space-x-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm rounded-lg border hover:bg-gray-100"
          >
            Cancel
          </button>
          <button className="flex-1 px-4 py-2 text-sm rounded-lg bg-[#53CFF0] text-black hover:bg-sky-600">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
