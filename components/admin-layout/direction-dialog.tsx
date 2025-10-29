"use client";

import { X, Bold, Italic, Underline, Link, List, AlignLeft } from "lucide-react";
import Image from "next/image";
interface DirectionsDialogProps {
  onClose: () => void;
}

export default function DirectionsDialog({ onClose }: DirectionsDialogProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg mx-4">
        <div className="flex justify-between items-center border-b px-5 py-3">
          <h2 className="text-base font-semibold text-gray-800">Directions</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-gray-500">
            Explain how guests can reach your rental
          </p>

          <p className="text-xs text-gray-700">GB English</p>

          {/* Toolbar */}
          <div className="flex items-center space-x-2 border rounded-md p-2">
            <Bold size={16} className="text-gray-800" />
            <Italic size={16} className="text-gray-800" />
            <Underline size={16} className="text-gray-800" />
            <Image src="/images/cut.png" alt="Cut" width={16} height={16} className="text-gray-600" />
            <Image src="/images/linkk.png" alt="Link" width={16} height={16} className="text-gray-600" />
            <Image src="/images/linespace.png" alt="Line Space" width={16} height={16} className="text-gray-600" />
            <Image src="/images/letter.png" alt="Letter" width={16} height={16} className="text-gray-600" />

          </div>

          {/* Textarea */}
          <textarea
            rows={5}
            placeholder="Outline the directions."
            className="w-full border rounded-md p-2 text-sm text-gray-700 focus:ring-1 focus:ring-gray-300 focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-3 border-t px-5 py-3 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm text-gray-700 bg-white border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button className="px-4 py-1.5 text-sm text-black bg-[#53CFF0] rounded hover:bg-[#53CFF0]">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
