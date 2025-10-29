"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number is required"),
  message: z.string().optional(),
  features: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    console.log("Form Submitted:", data);

    reset();
  };

  return (
    <section id="contact" className="max-w-3xl mx-auto py-16 px-6">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-sm uppercase tracking-wider text-black border px-3 py-1 rounded-sm bg-white-100 shadow-sm">
          Contact Us
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-8">
          Get Started With Your Hosting Dashboard
        </h2>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 bg-white rounded-lg mt-8"
      >
        {/* Full Name + Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              {...register("fullName")}
              className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-[#53CFF0] outline-none"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-[#53CFF0] outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Phone
          </label>
          <input
            type="text"
            {...register("phone")}
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-[#53CFF0] outline-none"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Tell Us About Your Hosting Needs
          </label>
          <textarea
            rows={4}
            {...register("message")}
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-[#53CFF0] outline-none"
          />
        </div>

        {/* Features Checkboxes */}
        <div>
          <p className="text-sm text-gray-600 mb-2">
            Which Features Are You Interested In?
          </p>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                value="Channel Manager"
                {...register("features")}
                className="rounded border-gray-300 bg-gray-400"
              />
              Channel Manager
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                value="Central Reservation System"
                {...register("features")}
                className="rounded border-gray-300 bg-gray-400"
              />
              Central Reservation System
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                value="Financial Dashboard"
                {...register("features")}
                className="rounded border-gray-300 bg-gray-400"
              />
              Financial Dashboard
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#53CFF0] to-[#00B8E9] text-white font-medium py-3 rounded-md shadow hover:opacity-90 transition"
          >
            {isSubmitting ? "Sending..." : "Send Your Message"}
          </button>
        </div>
      </form>
    </section>
  );
}
