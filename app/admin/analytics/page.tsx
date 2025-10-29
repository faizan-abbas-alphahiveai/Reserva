"use client"

import React from "react";
import Image from "next/image";
import {Hourglass} from "lucide-react";

const Analytics = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-4"
      style={{ backgroundImage: `url('/images/analytic-vector.png')` }}
    >
      <div className=" bg-opacity-80 p-8 rounded-lg shadow-lg max-w-xl w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center shadow">
            {/* Icon */}
            <Image
              src="/images/aa.png"
              alt="analytics"
              width={20}
              height={20}
              className="w-14 h-14"
            />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Advanced Analytics
        </h1>
        <p className="text-gray-600 mt-2 mb-6">
          We're working on deeper insights for your properties.
        </p>

        {/* Analytics Options */}
        <div className="space-y-4 text-left text-gray-700 bg-white rounded-md">
          <Option text="Revenue forecasting" dotColor="bg-blue-500" />
          <Option text="Market trend analysis" dotColor="bg-purple-500" />
          <Option text="Competitor benchmarking" dotColor="bg-yellow-500" />
          <Option text="Performance optimization" dotColor="bg-teal-500" />
        </div>

        {/* Coming Soon */}
        <div className="mt-8">
          <button className="w-full py-3 bg-gray-200 text-gray-500 rounded-md flex items-center justify-center space-x-2 cursor-not-allowed">
            <Hourglass className="w-4 h-4" />
            <span>Coming Soon</span>
          </button>
        </div>
      </div>
    </div>
  );
};

type OptionProps = {
  text: string;
  dotColor: string;
};

const Option = ({ text, dotColor }: OptionProps) => (
  <div className="flex items-center space-x-3">
    <span className={`w-3 h-3 rounded-full ${dotColor}`} />
    <span className="text-gray-700">{text}</span>
  </div>
);

export default Analytics;
