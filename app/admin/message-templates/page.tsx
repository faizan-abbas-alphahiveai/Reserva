"use client";

import { useState } from "react";
import { Dialog } from "@headlessui/react";
import Image from "next/image";

export default function MessageTemplates() {
  const [isOpen, setIsOpen] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [messageContent, setMessageContent] = useState("");

  return (
    <div className="min-h-screen bg-white flex flex-col px-4 sm:px-8 py-8 w-full">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 w-full">
        <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
          Message Templates
        </h1>

        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative w-10 h-10 shrink-0">
            <Image
              src="/images/avatarr.png"
              alt="User"
              width={40}
              height={40}
              className="object-cover rounded-full"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-[#B5FFC1] rounded-full" />
          </div>

          {/* User Info */}
          <div className="text-xs sm:text-sm truncate">
            <p className="font-medium">Brooklyn Simmons</p>
            <p className="text-gray-500">brooklyn@simmons.com</p>
          </div>
        </div>
      </header>

      {/* Template Form */}
      <div className="w-full space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Template Name
          </label>
          <input
            type="text"
            placeholder="Check in"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Message Content
          </label>
          <textarea
            placeholder="If you have any questions..."
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            rows={4}
            value={messageContent}
            onChange={(e) => setMessageContent(e.target.value)}
          />
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-lg transition"
        >
          + Create New Template
        </button>
      </div>

      {/* Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">
            <Dialog.Title className="text-lg font-semibold mb-4">
              Create Manual Reservation
            </Dialog.Title>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  placeholder="Welcome Message"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message Content
                </label>
                <textarea
                  placeholder="Hi {guest_name}..."
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  rows={5}
                  defaultValue={`Hi {guest_name}!\nWelcome to {property_name}! We're excited to have you stay with us. Your check-in is scheduled for {check_in_date}. Here are the details you'll need:\n📍 Property Address: 123 Main Street, City\n🕒 Check-in Time: 3:00 PM - 8:00 PM`}
                />
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-lg transition"
              >
                Create New Template
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
