"use client";

import Image from "next/image";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";

interface OverviewCardProps {
  title: string;
  value: string | number;
  icon: string;
  borderColor: string;
  backgroundColor?: string;
  subtext?: string;
  trend?: string;
}

export default function OverviewCard({
  title,
  value,
  icon,
  borderColor,
  backgroundColor,
  subtext,
  trend,
}: OverviewCardProps) {
  const isSame = trend?.toLowerCase() === "same";
  const isPositive = trend?.includes("+");
  const isNegative = trend?.includes("-");

  return (
    <div
      className={`p-4 rounded-lg border ${borderColor} ${backgroundColor} shadow-sm flex flex-col`}
    >
      {/* Top section */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm text-gray-500">{title}</h3>
          <p className="text-2xl font-semibold text-gray-800">{value}</p>
        </div>

        <div className="w-16 h-16 flex items-center justify-center">
          <Image
            src={icon}
            alt={title}
            width={44}
            height={44}
            className="object-contain"
          />
        </div>
      </div>

      {/* Bottom section - only show if trend or subtext exist */}
      {(trend || subtext) && (
        <div className="mt-2 flex items-center gap-2 text-sm">
          {trend && (
            <span
              className={`flex items-center gap-1 font-medium rounded-md px-2 py-1
                ${
                  isSame
                    ? "bg-gray-200 text-gray-500"
                    : isPositive
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
            >
              {isPositive && <ArrowUp size={14} />}
              {isNegative && <ArrowDown size={14} />}
              {isSame && <Minus size={14} />}
              {trend}
            </span>
          )}
          {subtext && <span className="text-gray-500">{subtext}</span>}
        </div>
      )}
    </div>
  );
}
