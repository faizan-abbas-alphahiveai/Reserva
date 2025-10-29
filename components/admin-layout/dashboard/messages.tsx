import Image from "next/image";
import { ChevronRight } from "lucide-react";
export default function Messages() {
  const messages = [
    {
      avatar: "/images/emily.png",
      name: "Emily Johnson",
      time: "2 minutes ago",
      text: "Hi! Just wanted to ask about early check-in options for tom...",
    },
    {
      avatar: "/images/david.png",
      name: "David Wilson",
      time: "2 minutes ago",
      text: "Thank you for the information about local restaurants......",
    },
    {
      avatar: "/images/jibon.png",
      name: "Jibon Haboib",
      time: "2 minutes ago",
      text: "Hi! Just wanted to ask about early check-in options for tom...",
    },
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
      <div className="flex justify-between items-center ">
        <h2 className="flex items-center gap-2 font-semibold text-[#414651] text-lg mb-4">
          <Image
            src="/images/m1.png"
            alt="iconreservation"
            className="w-10 h-10"
            width={20}
            height={20}
          />
          Messages
        </h2>
        <span className="flex items-center gap-2 text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
          3 new
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
      <h3 className="text-gray-500 mb-4 ">
        Chat with your guests and respond to inquiries quickly.
      </h3>
      <div className="space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className="border border-[#53CFF0] bg-sky-50 rounded-lg p-3 flex gap-3"
          >
            <Image
              src={msg.avatar}
              alt="avatar"
              height={30}
              width={30}
              className="w-10 h-10 rounded-full"
            />

            <div className="flex flex-col">
              <p className="font-medium">{msg.name}</p>
              <p className="text-xs text-gray-500 mt-1">{msg.time}</p>{" "}
              {/* Time below name */}
              <p className="text-sm text-gray-500 mt-1">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
