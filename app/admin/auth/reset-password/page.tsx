"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import SuccessScreen from "@/components/admin-layout/success-screen";
import { useRouter } from "next/navigation";

type Step = "form" | "submitting" | "success";

export default function ResetPasswordPage() {
  const [step, setStep] = useState<Step>("form");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setStep("submitting");

    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
      {/* Background Image */}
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

      {/* Main Card */}
      <div className="relative w-full max-w-md">
        {(step === "form" || step === "submitting") && (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-200/50 backdrop-blur-sm"
          >
            {/* Back Button */}
            <button
              type="button"
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-800 text-sm mb-4 flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              
            </button>

            {/* Header */}
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
              Reset Password
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              Easily reset your password and regain access to your favorite oyster community.
            </p>

            {/* Error */}
            {error && (
              <div className="mb-4 p-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded">
                {error}
              </div>
            )}

            {/* New Password Field */}
            <div className="mb-4 relative">
              <label htmlFor="password" className="block text-sm text-gray-800 mb-1">
                Enter new password
              </label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              <p className="text-xs text-gray-500 mt-1">
                Must be at least 8 characters.
              </p>
            </div>

            {/* Confirm Password Field */}
            <div className="mb-6 relative">
              <label htmlFor="confirmPassword" className="block text-sm text-gray-800 mb-1">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={step === "submitting"}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-black py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition"
            >
              {step === "submitting" && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {step === "submitting" ? "Submitting..." : "Submit"}
            </button>
          </form>
        )}

        {/* Success Screen */}
        {step === "success" && <SuccessScreen />}
      </div>
    </div>
  );
}
