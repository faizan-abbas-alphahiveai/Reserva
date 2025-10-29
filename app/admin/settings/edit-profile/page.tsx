"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";
import { ArrowLeft, Camera } from "lucide-react";
import Link from "next/link";

export default function EditProfilePage() {
  const [profileImage, setProfileImage] = useState("/images/profile-1.png");

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  return (
    <div className="min-h-screen py-6 px-2 sm:px-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 ">
          <Link href="/admin/settings">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
            Settings
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <Image
              src="/images/avatarr.png"
              alt="User"
              width={40}
              height={40}
              className="object-cover rounded-full"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-[#B5FFC1] rounded-full"></span>
          </div>
          <div className="text-xs sm:text-sm">
            <p className="font-medium">Brooklyn Simmons</p>
            <p className="text-gray-500">brooklyn@simmons.com</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Settings */}
        <div className="flex items-center space-x-3">
          {/* Clickable Image */}
          <label
            htmlFor="profileUpload"
            className="cursor-pointer w-12 h-12 flex-shrink-0 group relative"
          >
            <Image
              src={profileImage}
              alt="User"
              width={48}
              height={48}
              className="object-cover rounded-md"
            />
            {/* Camera overlay */}
            <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/40 opacity-0 group-hover:opacity-100 transition">
              <Camera className="w-5 h-5 text-white" />
            </div>
          </label>

          {/* Hidden Input */}
          <input
            id="profileUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          <div>
            <h2 className="font-medium text-gray-800">Profile Settings</h2>
            <p className="text-sm text-gray-500">
              Update your personal information
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <div className="flex flex-col">
              <label htmlFor="fullName" className="mb-1 text-sm text-gray-600">
                Full Name
              </label>
              <input
                id="fullName"
                className="border border-gray-300 rounded-md px-4 py-2 w-full"
                placeholder="Full Name"
                defaultValue="Brooklyn Simmons"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-1 text-sm text-gray-600">
                Email
              </label>
              <input
                id="email"
                className="border border-gray-300 rounded-md px-4 py-2 w-full"
                placeholder="Email"
                defaultValue="brooklyn@simmons.com"
              />
            </div>
          </div>
        </div>

        {/* Airbnb Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-300 flex items-center justify-between">
          <div className="flex items-start space-x-4">
            <Image
              src="/images/airbnbb.png"
              alt="Airbnb"
              width={50}
              height={50}
            />
            <div>
              <h3 className="font-medium text-red-600">Airbnb</h3>
              <p className="text-sm text-gray-500">
                OAuth integration via Airbnb API
              </p>
            </div>
          </div>
          <span className="bg-green-100 text-green-600 text-sm px-4 py-1 rounded-full">
            Connected
          </span>
        </section>

        {/* Booking.com Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-300">
          <div className="flex items-center justify-between">
            <div className="flex items-start space-x-4">
              <Image
                src="/images/bookingg.png"
                alt="Booking.com"
                width={50}
                height={50}
              />
              <div>
                <h3 className="font-medium text-blue-700">Booking.com</h3>
                <p className="text-sm text-gray-500">
                  Partner portal integration
                </p>
              </div>
            </div>
            <span className="text-sm bg-gray-50 rounded-full px-4 py-1 text-gray-800">
              Not Connected
            </span>
          </div>

          <button className="mt-4 w-full bg-blue-800 hover:bg-blue-900 text-white py-2 rounded-md font-medium transition">
            Connect via Airbnb API
          </button>
        </section>

        {/* Logout */}
        <button className="bg-sky-400 hover:bg-sky-500 text-black w-full py-2 mt-3 rounded-md font-medium transition">
          Save Changes
        </button>
      </div>
    </div>
  );
}
