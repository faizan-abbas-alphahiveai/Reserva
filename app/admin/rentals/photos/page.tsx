"use client";

import { useState } from "react";
import { Menu, Lightbulb, Upload ,X} from "lucide-react";
import Image from "next/image";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";

export default function PhotosPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const filesArray = Array.from(e.target.files);
    setSelectedFiles((prev) => [...prev, ...filesArray]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const filesArray = Array.from(e.dataTransfer.files);
    setSelectedFiles((prev) => [...prev, ...filesArray]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };
  // sample photo data
  const photos = [
    { id: 1, src: "/images/cover1.png", isCover: true },
    { id: 2, src: "/images/cover2.png", isCover: false },
    { id: 3, src: "/images/cover3.png", isCover: true },
    { id: 4, src: "/images/cover4.png", isCover: false },
    { id: 5, src: "/images/cover5.png", isCover: true },
    { id: 6, src: "/images/cover6.png", isCover: false },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar (fixed and non-scrollable with page) */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main content area (scrollable) */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between mb-6 md:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-700 hover:text-gray-900"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-gray-900">Photos</span>
            <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-md">
              Completed
            </span>
          </div>

          <button className="flex items-center text-sm text-gray-800 hover:text-gray-800">
            <Lightbulb className="w-4 h-4 mr-1" />
            Tips
          </button>
        </div>

        {/* Instruction Text */}
        <p className="text-sm text-gray-600 mb-2 mt-6">
          Catch a potential guest’s eye with high-quality photos. Include a
          variety of perspectives (interior and exterior) to give them the best
          overall impression of your place.
        </p>

        <p className="text-sm font-medium text-gray-800 mb-2 mt-6">
          GB English
        </p>

        {/* Upload Box */}
        <p className="text-sm font-medium text-gray-800 mb-2 mt-4">
          Upload or drag & drop your photos
        </p>
        <div className="w-full">
          {/* Upload Box */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-gray-300 rounded-lg p-14 mb-6 text-center hover:bg-gray-50 transition cursor-pointer"
          >
            <label htmlFor="file-upload" className="cursor-pointer block">
              <Upload className="mx-auto text-gray-400 mb-2" size={32} />
              <p className="text-sm text-gray-600">
                Upload or drag & drop your photos
              </p>
            </label>

            <input
              id="file-upload"
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Preview Section */}
          {selectedFiles.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {selectedFiles.map((file, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${idx}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                  <button
                    onClick={() => removeFile(idx)}
                    className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>
                  <p className="text-xs text-gray-500 mt-1 truncate">
                    {file.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Note */}
        <p className="text-xs text-gray-500 mt-4 mb-4">
          Make sure your pictures are in JPG or PNG format, with a file size
          between 5MB and 20MB.
        </p>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative border border-gray-200 rounded-lg overflow-hidden"
            >
              {photo.isCover && (
                <span className="absolute top-2 left-2 bg-white text-gray-900 text-xs px-2 py-0.5 rounded z-10">
                  Cover
                </span>
              )}

              <div className="relative w-full h-48">
                <Image
                  src={photo.src}
                  alt="Property Photo"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-2 border-t border-gray-200 bg-white">
                <input
                  type="text"
                  placeholder="Add Caption"
                  className="w-full text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
                <div className="flex justify-end text-xs text-gray-500 mt-1">
                  0/100
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
