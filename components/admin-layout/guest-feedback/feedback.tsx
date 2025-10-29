"use client";

import Image from "next/image";

interface GuestFeedbackCardProps {
  name: string;
  date: string;
  avatar: string;
  tags: string[];
  review: string;
  rating: number;
  status?: string;
  property?: string;
}

export default function GuestFeedbackCard({
  name,
  date,
  avatar,
  tags,
  review,
  rating,
  status,
  property,
}: GuestFeedbackCardProps) {
  return (
    <div className="p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col bg-white w-full">
      {/* Top: Avatar + Details */}
      <div className="flex flex-col sm:flex-row items-start gap-3">
        <Image
          src={avatar}
          alt={name}
          width={48}
          height={48}
          className="rounded-full shrink-0"
        />

        <div className="flex-1 w-full">
          {/* Name + Rating */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="font-semibold text-gray-800 text-base">{name}</h3>
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${
                    i < rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Date */}
          <p className="text-xs sm:text-sm text-gray-500 mt-1">{date}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag, idx) => {
              let bg = "bg-gray-100";
              let text = "text-gray-600";

              if (tag === "Cleanliness") {
                bg = "bg-green-100";
                text = "text-[#1DAE00]";
              } else if (tag === "Communication") {
                bg = "bg-sky-100";
                text = "text-[#2D6CDF]";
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

          {/* Review */}
          <p className="mt-3 text-gray-700 text-sm leading-relaxed">
            {review}
          </p>

          {/* Property + Status */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-3">
            {property && (
              <p className="text-xs text-gray-400">{property}</p>
            )}
            {status && (
              <span className="text-xs px-2 py-1 bg-green-100 text-[#1DAE00] rounded-md self-start sm:self-auto">
                {status}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
