"use client";

import { useState } from "react";
import { Send, Check, Heart } from "lucide-react";

export default function FeedbackPage() {
  const [form, setForm] = useState({
    easeOfUse: "",
    functionality: "",
    comments: "",
    name: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    setSubmitted(true);
  };

  return (
    <div className="max-w-full sm:p-10 mx-auto">
      {/* Header */}
      <div className="text-center mb-6 border-b pb-6">
        <div className="w-12 h-12 mx-auto bg-blue-100 rounded-md flex items-center justify-center mb-3">
        <Heart className="w-6 h-6 text-blue-500 fill-blue-500" />

        </div>
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
          We Value Your Feedback!
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Your insights help us make the dashboard even better.
        </p>
      </div>

      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-4xl sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Ease of Use */}
            <div className=" border border-gray-300 rounded-lg p-4">
              <h2 className="font-medium text-gray-800 mb-2">Ease of Use</h2>
              <p className="text-sm text-gray-700 mb-3">
                Was the dashboard easy to navigate?
              </p>
              <div className="space-y-2">
                {[
                  "Excellent - Very intuitive and easy to use",
                  "Good - Some minor issues",
                  "Fair - Some difficulty navigating",
                  "Poor - Difficult to use",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="radio"
                      name="easeOfUse"
                      value={option}
                      checked={form.easeOfUse === option}
                      onChange={handleChange}
                      className="text-blue-500 focus:ring-blue-500"
                      required
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            {/* Functionality */}
            <div className=" border border-gray-300 rounded-lg p-4">
              <h2 className="font-medium text-gray-800 mb-2">Functionality</h2>
              <p className="text-sm text-gray-700 mb-3">
                Did all features work as expected?
              </p>
              <div className="space-y-2">
                {[
                  "Yes, everything worked perfectly",
                  "Most features worked, some minor issues",
                  "Some features didn’t work",
                  "Many features didn’t work properly",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="radio"
                      name="functionality"
                      value={option}
                      checked={form.functionality === option}
                      onChange={handleChange}
                      className="text-blue-500 focus:ring-blue-500"
                      required
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div className=" border border-gray-300 rounded-lg p-4">
              <h2 className="font-medium text-gray-800 mb-2">
                Additional Comments
              </h2>
              <p className="text-sm text-gray-700 mb-3">
                Feel free to leave any additional comments or ideas.
              </p>
              <textarea
                id="comments"
                name="comments"
                rows={4}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="Share any other thoughts..."
                value={form.comments}
                onChange={handleChange}
                required
              />
            </div>

            {/* Contact Info */}
            <div className="border border-gray-300 rounded-lg p-4 space-y-4">
              <h2 className="font-medium text-gray-800">Contact Information</h2>
              <p className="text-sm text-gray-700">
                If you’d like us to follow up, please provide your contact
                information.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email address"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Footer Section (Switch between Submit + Thank You) */}
            {!submitted ? (
              <>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-sky-400 hover:bg-sky-500 text-black py-2 rounded-md font-medium transition"
                >
                  <Send className="w-4 h-4" />
                  Submit Feedback
                </button>
                <p className="text-center text-xs text-gray-500">
                  Thank you for taking the time to help us improve!
                </p>
              </>
            ) : (
              <div className="text-center space-y-3">
                <Check className="w-12 h-12 bg-green-100 rounded-full p-2 mx-auto text-green-500" />
                <h2 className="text-lg font-semibold text-gray-800">
                  Thank You!
                </h2>
                <p className="text-sm text-gray-600">
                  Your feedback has been submitted successfully. We appreciate
                  your time and input!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  type="button"
                  className="bg-sky-400 hover:bg-sky-500 text-black px-6 py-2 rounded-md font-medium transition"
                >
                  Submit Another Response
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
