"use client";

import { useState } from "react";
import OverviewCard from "@/components/admin-layout/dashboard/overview-card";
import GuestFeedbackCard from "@/components/admin-layout/guest-feedback/feedback";
import Image from "next/image";
import {
  MousePointer2,
  Check,
  Send,
  Bold,
  Italic,
  Link,
  AtSign,
} from "lucide-react";

export default function GuestsFeedbackPage() {
  const feedbacks = [
    {
      name: "Harry Maguire",
      date: "Sep 15, 2024",
      avatar: "/images/guest.png",
      tags: ["Cleanliness", "Communication"],
      review:
        "Amazing stay! The property was spotless and the host was very responsive would definitely book again....",
      fullReview:
        "Amazing stay! The property was spotless and the host was very responsive would definitely book again. The food was exceptional, service was prompt and friendly, and the atmosphere was perfect for our anniversary dinner. The chef’s special was absolutely divine, and our server Maria went above and beyond to make our evening special. Will definitely be returning!",
      rating: 5,
      status: "Resolved",
      property: "Sunset Villa",
    },
    {
      name: "Harry Maguire",
      date: "Sep 15, 2024",
      avatar: "/images/guest.png",
      tags: ["Cleanliness", "Communication"],
      review:
        "Amazing stay! The property was spotless and the host was very responsive would definitely book again....",
      fullReview:
        "Amazing stay! Everything was well-organized, the host was super helpful, and the villa was beautiful. Would recommend to others.",
      rating: 4,
      status: "Resolved",
      property: "Sunset Villa",
    },
  ];

  const [selectedFeedback, setSelectedFeedback] = useState(feedbacks[0]);

  return (
    <div className="p-3 md:p-6 space-y-6 min-h-screen">
      {/* Page Title */}
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-[#434342]">
        Guests Feedback
      </h1>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard
          title="Avg Airbnb Rating"
          value="4.7"
          icon="/images/guest-a.png"
          borderColor="border-red-300"
          backgroundColor="bg-red-50"
        />
        <OverviewCard
          title="Avg Booking.com Review"
          value="78%"
          icon="/images/guest-b.png"
          borderColor="border-blue-300"
          backgroundColor="bg-blue-50"
        />
        <OverviewCard
          title="Top Issue"
          value="Cleanliness"
          icon="/images/guest-c.png"
          borderColor="border-yellow-300"
          backgroundColor="bg-yellow-50"
        />
        <OverviewCard
          title="Top Reviews"
          value="178"
          icon="/images/guest-r.png"
          borderColor="border-green-300"
          backgroundColor="bg-green-50"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <select className="border px-3 py-2 rounded-md text-sm w-full sm:w-auto">
          <option>All Ratings</option>
          <option>5 Stars</option>
          <option>4 Stars</option>
        </select>
        <select className="border px-3 py-2 rounded-md text-sm w-full sm:w-auto">
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>Last 6 months</option>
        </select>
      </div>

      {/* Main Content: Feedback List + Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Feedback list */}
        <div className="space-y-4">
          {feedbacks.map((feedback, idx) => (
            <div
              key={idx}
              className={`cursor-pointer ${
                selectedFeedback === feedback
                  ? "ring-1 ring-gray-300 rounded-lg"
                  : ""
              }`}
              onClick={() => setSelectedFeedback(feedback)}
            >
              <GuestFeedbackCard {...feedback} />
            </div>
          ))}
        </div>

        {/* Right: Selected Feedback details */}
        <div className="space-y-4">
          {selectedFeedback && (
            <>
              {/* Guest Info Card */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <Image
                    src={selectedFeedback.avatar}
                    alt={selectedFeedback.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div className="flex-1 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="font-semibold text-gray-800">
                        {selectedFeedback.name}
                      </h3>
                      {/* Stars */}
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i < selectedFeedback.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500">
                      {selectedFeedback.date} - {selectedFeedback.property}
                    </p>

                    {/* Tags + Status */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-2 gap-2">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {selectedFeedback.tags.map((tag, idx) => {
                          let bg = "bg-gray-100";
                          let text = "text-gray-600";

                          if (tag === "Cleanliness") {
                            bg = "bg-green-100";
                            text = "text-green-700";
                          } else if (tag === "Communication") {
                            bg = "bg-sky-100";
                            text = "text-blue-700";
                          }

                          return (
                            <span
                              key={idx}
                              className={`text-xs px-2 py-1 rounded-md ${bg} ${text}`}
                            >
                              {tag}
                            </span>
                          );
                        })}
                      </div>

                      {/* Status */}
                      {selectedFeedback.status && (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-md self-start sm:self-auto">
                          {selectedFeedback.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Card with Actions */}
              <div className="p-4 rounded-lg border border-gray-200 shadow-sm bg-white">
                <h2 className="font-semibold text-gray-800 text-base sm:text-lg">
                  Guest Review
                </h2>
                <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                  {selectedFeedback.fullReview}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:justify-end">
                  <button className="flex items-center justify-center gap-1 px-4 py-2 rounded-md bg-[#53CFF0] text-white text-sm font-medium">
                    <MousePointer2 className="w-4 h-4" /> Reply
                  </button>
                  <button className="flex items-center justify-center gap-1 px-4 py-2 rounded-md bg-[#1DAE00] text-white text-sm font-medium">
                    <Check className="w-4 h-4" /> Mark as Resolved
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Reply Box */}
          {selectedFeedback && (
            <div className="p-4 rounded-lg border border-gray-200 shadow-sm bg-white">
              <h2 className="font-semibold text-gray-800 mb-4 text-base sm:text-lg">
                Reply
              </h2>
              <div className="flex flex-col sm:flex-row items-start gap-3">
                {/* Avatar */}
                <Image
                  src={selectedFeedback.avatar}
                  alt={selectedFeedback.name}
                  width={36}
                  height={36}
                  className="rounded-full"
                />

                {/* Reply Input + Actions */}
                <div className="flex-1 border border-gray-200 rounded-md p-2 w-full">
                  {/* Auto-growing textarea */}
                  <textarea
                    placeholder="Type your reply..."
                    className="w-full border-none resize-none focus:outline-none text-sm text-gray-700 placeholder-gray-400"
                    rows={1}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = "auto"; // reset
                      target.style.height = target.scrollHeight + "px"; // expand
                    }}
                  />

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-2 gap-3">
                    {/* Formatting buttons */}
                    <div className="flex gap-4 text-gray-500 text-sm">
                      <Bold className="w-4 h-4" />
                      <Italic className="w-4 h-4" />
                      <Link className="w-4 h-4" />
                      <AtSign className="w-4 h-4" />
                    </div>

                    {/* Cancel + Send */}
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                      <button className="text-sm text-gray-500 hover:underline">
                        Cancel
                      </button>
                      <button className="flex items-center justify-center gap-1 px-4 py-1.5 bg-sky-400 hover:bg-sky-500 text-white text-sm rounded-md">
                        Send <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
