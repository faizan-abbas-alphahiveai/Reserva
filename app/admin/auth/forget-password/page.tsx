"use client";

import { useState, FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const bgSrc = "/images/signup.jpg";

  const validate = () => {
    if (!email) {
      setError("Email is required");
      return false;
    }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);

    alert("Reset link sent to " + email);
    // router.push("/auth/check-email");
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

      {/* Card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-200/50 backdrop-blur-sm">
          {/* Header */}
          <div className="text-start mb-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-800 text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4 text-gray-700" />
            </button>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Forgot Password
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Reset your password by entering your email below.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 rounded-lg border text-sm transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  error ? "border-red-300 bg-red-50" : "border-gray-200"
                }`}
                aria-invalid={!!error}
                aria-describedby={error ? "email-error" : undefined}
              />
              {error && (
                <p id="email-error" className="text-sm text-red-600 mt-1">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-medium transition disabled:opacity-60 text-sm"
            >
              {loading ? "Sending..." : "Continue"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <a
              href="/admin/auth/signup"
              className="text-black font-medium hover:text-cyan-700"
            >
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
