"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import LogoutDialog from "@/components/admin-layout/logout-dialog";

// shadcn Select
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SettingsPage = () => {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <div className="min-h-screen py-6 px-2 sm:px-8">
      {/* ---------------- Header ---------------- */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
            Settings
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Track your revenue and financial performance
          </p>
        </div>

        {/* Avatar + Info */}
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

      {/* ---------------- Content ---------------- */}
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Settings */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 flex items-center justify-center text-xl font-medium text-gray-600">
            <Image
              src="/images/profile-1.png"
              alt="User"
              width={40}
              height={40}
              className="object-cover rounded-md"
            />
          </div>
          <div>
            <h2 className="font-medium text-gray-800">Profile Settings</h2>
            <p className="text-sm text-gray-500">
              Update your personal information
            </p>
          </div>
        </div>

        {/* Profile Form */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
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

            {/* Email */}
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

          <Link href="/admin/settings/edit-profile" passHref>
            <button className="bg-sky-400 hover:bg-sky-500 text-black w-full py-2 mt-3 rounded-md font-medium transition">
              Edit Profile
            </button>
          </Link>
        </div>

        {/* Connection sections */}
        <section className="bg-gray-50 border border-gray-300 p-6 rounded-xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <Image
              src="/images/connect.png"
              alt="connection"
              width={50}
              height={50}
            />
            <div>
              <h3 className="font-medium text-gray-600">
                Direct Booking Website Connection
              </h3>
              <p className="text-sm text-gray-400">
                Manage your booking platform integrations
              </p>
            </div>
          </div>
          <span className="bg-gray-300 text-gray-600 text-sm px-4 py-1 rounded-full">
            Coming Soon
          </span>
        </section>

        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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

        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-300">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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

        {/* ---------------- App Preferences ---------------- */}
        <section className="bg-purple-50 p-6 rounded-xl shadow-sm border border-[#802DDF]">
          <div className="flex items-start space-x-4">
            <Image
              src="/images/app.png"
              alt="app-preferences"
              width={50}
              height={50}
            />
            <div>
              <h3 className="font-medium text-purple-700">App Preferences</h3>
              <p className="text-sm text-gray-500">
                Customize your app experience
              </p>
            </div>
          </div>
        </section>

        {/* Language & Currency with shadcn Select */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Language */}
          <div>
            <label className="block mb-1 text-sm text-gray-600">Language</label>
            <Select defaultValue="en">
              <SelectTrigger className="w-full border border-gray-300 rounded-md px-4 py-2">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Currency */}
          <div>
            <label className="block mb-1 text-sm text-gray-600">Currency</label>
            <Select defaultValue="usd">
              <SelectTrigger className="w-full border border-gray-300 rounded-md px-4 py-2">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">USD ($)</SelectItem>
                <SelectItem value="eur">EUR (€)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Support */}

        <Link href="/admin/settings/feedback">
          <div className="bg-white mt-6 p-4 border border-gray-300 rounded-xl shadow-sm flex justify-between items-center cursor-pointer hover:bg-gray-50 transition">
            <span className="text-gray-800 font-medium">
              Support & Feedback
            </span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </Link>

        {/* Logout */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-300">
          <div className="flex items-start space-x-4">
            <Image
              src="/images/logout.png"
              alt="logout"
              width={50}
              height={50}
            />
            <div className="flex-1">
              <h3 className="text-red-600 font-medium mb-2">Account</h3>
              <p className="text-sm text-gray-500 mb-4">
                Sign out of your account
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLogoutOpen(true)}
            className="bg-white text-[#EF4444] py-2 w-full rounded-md border border-[#EF4444] font-medium transition hover:bg-[#EF4444] hover:text-white"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Logout Dialog */}
      <LogoutDialog
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        onConfirm={() => {
          alert("Logout clicked");
        }}
      />
    </div>
  );
};

export default SettingsPage;
