"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function OtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (value: string, index: number) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 3) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    if (enteredOtp.length === 4) {
      // Replace with real validation logic
      console.log("OTP entered:", enteredOtp);
      router.push("/admin/auth/reset-password");
    } else {
      alert("Please enter a valid 4-digit OTP.");
    }
  };

  return (
   <div className="min-h-screen  flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-[1]">
        <Image
          src="/images/background.png"
          alt="Background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-200/50 backdrop-blur-sm">
          {/* Header */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-800 text-sm mb-4 flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </button>

            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
              Enter OTP
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Verify your identity by entering the OTP sent to your registered
              phone number.
            </p>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-between sm:justify-center gap-2 sm:gap-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 h-12 sm:w-14 sm:h-14 text-center text-xl sm:text-2xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                />
              ))}
            </div>

            {/* Timer */}
            <p className="text-sm text-center text-gray-500">
              Resend code in:{" "}
              <span className="font-medium text-gray-800">
                {`00:${timer.toString().padStart(2, "0")}`}
              </span>
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
            >
              Confirm OTP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
