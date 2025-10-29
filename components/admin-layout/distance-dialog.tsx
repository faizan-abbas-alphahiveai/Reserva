"use client";

import {
  X,
  Plane,
  Bus,
  Train,
  Car,
 Sailboat,
 BrickWall,
} from "lucide-react";
import { useState } from "react";

interface DistancesDialogProps {
  onClose: () => void;
}

export default function DistancesDialog({ onClose }: DistancesDialogProps) {
  const [unit, setUnit] = useState<"km" | "mi">("km");

  // Each field now includes an icon
  const fields = [
    { label: "Airport", icon: Plane },
    { label: "Bus", icon: Bus },
    { label: "Underground", icon: BrickWall },
    { label: "Train", icon: Train },
    { label: "Motorway", icon: Car },
    { label: "Port", icon: Sailboat },
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg mx-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-5 py-3">
          <h2 className="text-base font-semibold text-gray-800">Distances</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <p className="text-sm text-gray-500">
            Edit distance to nearby transport options.
          </p>

          {/* Tabs */}
          <div className="flex space-x-2 bg-gray-100 p-1 rounded-md w-fit">
            <button
              className={`px-3 py-1 rounded text-sm font-medium transition ${
                unit === "km" ? "bg-white shadow" : "text-gray-500"
              }`}
              onClick={() => setUnit("km")}
            >
              Kilometers
            </button>
            <button
              className={`px-3 py-1 rounded text-sm font-medium transition ${
                unit === "mi" ? "bg-white shadow" : "text-gray-500"
              }`}
              onClick={() => setUnit("mi")}
            >
              Miles
            </button>
          </div>

          {/* Input Fields */}
          <div className="space-y-3">
            {fields.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-between border rounded-md px-3 py-2"
              >
                <div className="flex items-center space-x-2">
                  <Icon size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-700">{label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-20 border rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                  <span className="text-sm text-gray-600">
                    {unit === "km" ? "Km" : "Mi"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            If the distance to your property is less than 1 km, such as 200 m,
            enter the distance as a decimal number. This would be <strong>0.2</strong>.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t px-5 py-3 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm text-gray-700 bg-white border rounded hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button className="px-4 py-1.5 text-sm text-black bg-[#53CFF0] rounded hover:bg-sky-600 transition">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
