"use client";

import { useState, useEffect } from "react";
import {
  Send,
  Paperclip,
  EllipsisVertical,
  Phone,
  Users,
  Mail,
  MapPin,
  Languages,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  X,
} from "lucide-react";
import Image from "next/image";

interface Message {
  id: number;
  name: string;
  time: string;
  channel: "Airbnb" | "Booking.com";
  preview: string;
  avatar: string;
}

const messages: Message[] = [
  {
    id: 1,
    name: "Brandon",
    time: "5:40 am",
    channel: "Airbnb",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user1.png",
  },
  {
    id: 2,
    name: "Nathan",
    time: "5:43 am",
    channel: "Booking.com",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user2.png",
  },
  {
    id: 3,
    name: "Harold",
    time: "5:43 am",
    channel: "Booking.com",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user3.png",
  },
  {
    id: 4,
    name: "Shane",
    time: "5:43 am",
    channel: "Airbnb",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user4.png",
  },
  {
    id: 5,
    name: "Jacob",
    time: "5:43 am",
    channel: "Booking.com",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user5.png",
  },
  {
    id: 6,
    name: "Robert",
    time: "5:43 am",
    channel: "Booking.com",
    preview:
      "Gee, its been good news all day. i met someone special today. she's really pretty.",
    avatar: "/images/user6.png",
  },
];

function RightSidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-sm font-semibold text-gray-800 mb-3">
        <span>Reservation ID:B15345949</span>
        {onClose ? (
          <button
            onClick={onClose}
            className="rounded hover:bg-gray-100 p-1"
            aria-label="Close reservation"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <Image
            src="/images/res.png"
            alt="reservation"
            width={16}
            height={16}
          />
        )}
      </div>

      <div className="mt-1 border rounded-lg p-4 text-sm text-gray-700">
        <span className="inline-block text-xs font-medium text-red-600 mb-2">
          Booked
        </span>
        <p className="text-sm font-semibold text-gray-800">
          Ashleigh Longhurst
        </p>
        <p className="text-xs text-gray-500 mt-2">6 Adults</p>

        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-gray-500">2 Nights, from Airbnb</p>
          <Image src="/images/res-a.png" alt="Airbnb" width={24} height={24} />
        </div>

        <p className="text-xs text-gray-500 mt-2">Reservation ID:B15345949</p>

        <div className="grid grid-cols-2 border-t mt-3 text-center">
          <div className="mt-3">
            <p className="text-xs text-gray-400">Fri</p>
            <p className="text-sm font-medium">22 Aug 25</p>
            <p className="text-xs text-gray-500">Check-in</p>
          </div>
          <div className="border-l mt-3 mb-3 border-gray-200">
            <p className="text-xs text-gray-400">Sun</p>
            <p className="text-sm font-medium">24 Aug 25</p>
            <p className="text-xs text-gray-500">Check-out</p>
          </div>
        </div>

        <div className="space-y-1 text-sm border-t pt-2 mt-2">
          <div className="flex justify-between">
            <span>Due</span>
            <span>$870.00</span>
          </div>
          <div className="flex justify-between">
            <span>Paid</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>$870.00</span>
          </div>
        </div>
      </div>

      <div className="mt-4 border rounded-lg p-4">
        <h4 className="font-medium text-gray-800 mb-3">Guest details</h4>
        <ul className="text-sm text-gray-600 space-y-3">
          <li className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-600" /> Full Name
          </li>
          <li className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-600" /> Email
          </li>
          <li className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-600" /> Phone Number
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-600" /> Location
          </li>
          <li className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-gray-600" /> Language
          </li>
        </ul>

        <div className="grid grid-cols-2 border-t mt-3 text-center">
          <div className="mt-3">
            <p className="text-xs text-gray-400">Fri</p>
            <p className="text-sm font-medium">22 Aug 25</p>
            <p className="text-xs text-gray-500">Check-in</p>
          </div>
          <div className="border-l mt-3 border-gray-200">
            <p className="text-xs text-gray-400">Sun</p>
            <p className="text-sm font-medium">24 Aug 25</p>
            <p className="text-xs text-gray-500">Check-out</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [activeMessage, setActiveMessage] = useState<number>(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [showChat, setShowChat] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [isLgUp, setIsLgUp] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => {
      const md = window.innerWidth >= 768;
      const lg = window.innerWidth >= 1024;
      setIsLgUp(lg);
      setShowChat(md);
      if (lg) setShowRightSidebar(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentMessage =
    messages.find((msg) => msg.id === activeMessage) || messages[0];

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(240px,280px),1fr] lg:grid-cols-[minmax(240px,280px),1fr,minmax(260px,320px)] h-full overflow-hidden">
        {/* LEFT SIDEBAR */}
        <aside
          className={`bg-white border-r flex-col overflow-y-auto transition-all ${
            showChat ? "hidden md:flex" : "flex"
          }`}
        >
          <div className="flex items-center justify-between p-4 font-semibold text-gray-700 border-b relative">
            <span>Messages</span>
            <div className="relative">
              <button
                onClick={() => setMenuOpen((s) => !s)}
                className="rounded hover:bg-gray-100 p-1"
                aria-label="Messages menu"
              >
                <EllipsisVertical className="w-5 h-5 text-gray-500" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Select Chat
                  </button>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Clear Chat
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-3 px-3 py-3 cursor-pointer hover:bg-[#EDFBFF] ${
                  activeMessage === m.id
                    ? "bg-[#EDFBFF] border-l-2 border-[#53CFF0]"
                    : ""
                }`}
                onClick={() => {
                  setActiveMessage(m.id);
                  setShowChat(true);
                }}
              >
                <Image
                  src={m.avatar}
                  alt={m.name}
                  width={36}
                  height={36}
                  className="rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-800">
                        {m.name}
                      </p>
                      <span className="text-xs text-gray-400">{m.time}</span>
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        m.channel === "Airbnb"
                          ? "text-red-600 bg-red-100 px-2 py-0.5 rounded-full"
                          : "text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full"
                      }`}
                    >
                      {m.channel}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 break-words whitespace-normal mt-1">
                    {m.preview}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* MIDDLE CHAT */}
        {showChat && (
          <main className="flex-1 flex flex-col overflow-y-auto bg-white">
            {/* Chat Header */}
            <div className="p-3.5 border-b flex items-center gap-3">
              <div className="md:hidden">
                <button
                  onClick={() => setShowChat(false)}
                  className="rounded hover:bg-gray-100 p-1"
                  aria-label="Back to messages"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <Image
                src={currentMessage?.avatar || "/images/default.png"}
                alt={currentMessage?.name || "User"}
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="flex-1">
                {/* Desktop (lg+) */}
                <div className="hidden lg:block">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-gray-800">
                      {currentMessage?.name}
                    </p>
                    <span
                      className={`text-xs font-medium ${
                        currentMessage?.channel === "Airbnb"
                          ? "text-red-600 bg-red-100 px-2 py-0.5 rounded-full"
                          : "text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full"
                      }`}
                    >
                      {currentMessage?.channel}
                    </span>
                    <p className="flex items-center text-xs text-gray-500">
                      <Users className="w-3 h-3 mr-1" />2 Guests
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Stay: 4 Nights{" "}
                    <span className="text-black">(12 Sep – 16 Sep)</span>
                  </p>
                </div>

                {/* Mobile & Tablet */}
                <div className="block lg:hidden">
                  <p className="font-semibold text-gray-800">
                    {currentMessage?.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Stay: 4 Nights{" "}
                    <span className="flex items-center text-xs text-black whitespace-nowrap mt-1">
                      (12 Sep – 16 Sep)
                    </span>
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                    <span
                      className={`text-xs font-medium ${
                        currentMessage?.channel === "Airbnb"
                          ? "text-red-600 bg-red-100 px-2 py-0.5 rounded-full"
                          : "text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full"
                      }`}
                    >
                      {currentMessage?.channel}
                    </span>
                    <p className="flex items-center text-xs text-gray-500 whitespace-nowrap mt-1">
                      <Users className="w-3 h-3 mr-1" /> 2 Guests
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2 ml-auto">
                <button className="rounded-full hover:bg-gray-100 p-1">
                  <Phone className="w-4 h-4" />
                </button>
                <button
                  className="rounded-full hover:bg-gray-100 p-1 lg:hidden"
                  onClick={() => setShowRightSidebar((s) => !s)}
                >
                  {showRightSidebar ? (
                    <ChevronLeft className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            {/* Chat Messages */}{" "}
            <div className="flex-1 overflow-y-auto p-3 space-y-6">
              {" "}
              <div className="flex items-start gap-3">
                {" "}
                <Image
                  src="/images/user1.png"
                  alt="Brandon"
                  width={32}
                  height={32}
                  className="rounded-full"
                />{" "}
                <div>
                  {" "}
                  <p className="text-xs text-gray-500 mb-1">
                    Brandon · 4:27pm
                  </p>{" "}
                  <div className="max-w-xs md:max-w-lg">
                    {" "}
                    <p className="text-sm text-gray-800">
                      {" "}
                      Lorem ipsum dolor sit amet consectetur. Dictum sociis
                      fermentum sodales nisl.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex items-start gap-3">
                {" "}
                <Image
                  src="/images/avatarr.png"
                  alt="Me"
                  width={32}
                  height={32}
                  className="rounded-full"
                />{" "}
                <div>
                  {" "}
                  <p className="text-xs text-gray-500 mb-1">Me · 4:29pm</p>{" "}
                  <div className="max-w-xs md:max-w-lg">
                    {" "}
                    <p className="text-sm text-gray-800">
                      {" "}
                      Lorem ipsum dolor sit amet consectetur. Dictum sociis
                      fermentum sodales nisl.{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex items-start gap-3">
                {" "}
                <Image
                  src="/images/user1.png"
                  alt="Brandon"
                  width={32}
                  height={32}
                  className="rounded-full"
                />{" "}
                <div>
                  {" "}
                  <p className="text-xs text-gray-500 mb-1">
                    Brandon · 4:31pm
                  </p>{" "}
                  <div className="max-w-xs md:max-w-lg space-y-2">
                    {" "}
                    <p className="text-sm text-gray-800">
                      {" "}
                      Lorem ipsum dolor sit amet consectetur. Dictum sociis
                      fermentum sodales nisl.{" "}
                    </p>{" "}
                    <Image
                      src="/images/room1.png"
                      alt="Room"
                      width={600}
                      height={300}
                      className="rounded-md w-full h-auto"
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            {/* Chat Input */}
            <div className="p-3 border-t flex items-center gap-2 bg-white">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="w-full pr-10 pl-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                  <Paperclip className="w-5 h-5" />
                </button>
              </div>
              <button className="p-2 bg-[#53CFF0] text-white rounded hover:bg-[#40bcd8]">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </main>
        )}

        {/* RIGHT SIDEBAR (desktop) */}
        <aside className="bg-white border-l hidden lg:flex flex-col p-4 overflow-y-auto">
          <RightSidebarContent />
        </aside>
      </div>

      {/* RIGHT SIDEBAR Overlay (mobile+tablet) */}
      {!isLgUp && showRightSidebar && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/30"
            onClick={() => setShowRightSidebar(false)}
            aria-hidden
          />
          <div className="w-[320px] bg-white border-l p-4 overflow-y-auto shadow-xl">
            <RightSidebarContent onClose={() => setShowRightSidebar(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
