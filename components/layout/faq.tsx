"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "What industries do you specialize in?",
    answer: "We specialize in multiple industries including tech, healthcare, finance, and more.",
  },
  {
    question: "Do you handle content creation as well?",
    answer: "Yes, we offer complete content creation services including copywriting, graphic design, video production, and photography.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we provide free initial consultations to understand your needs and goals.",
  },
  {
    question: "How involved will I be in the process?",
    answer: "We value collaboration. You'll be involved in key decisions, reviews, and approvals, while we manage the execution process.",
  },
  {
    question: "How long does it take to see results?",
    answer: "Most clients start seeing measurable results within 3–6 months, depending on the scope of work.",
  },
  {
    question: "What's your pricing model?",
    answer: "Our pricing model is flexible based on project requirements. Contact us for a detailed quote.",
  },
];

export default function FAQSection() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter((i) => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  // Split into 2 columns
  const firstColumn = faqs.slice(0, Math.ceil(faqs.length / 2));
  const secondColumn = faqs.slice(Math.ceil(faqs.length / 2));

  return (
    <section id="faqs" className="max-w-5xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-sm text-gray-500 uppercase p-2 border border-gray-400 bg-[#F7F7F7] rounded-full">
          FAQs
        </span>
        <h2 className="text-4xl font-bold mt-6">Frequently Asked Questions</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          As we couldn’t find anything on the market that checked those boxes, we decided to build our own recruiting software. Our tool is easy to set up.
        </p>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First column */}
        <div className="space-y-4">
          {firstColumn.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg shadow-sm"
            >
              <button
                className="flex justify-between items-center w-full p-4 text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-medium text-gray-900">
                  {faq.question}
                </span>
                {openIndexes.includes(index) ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndexes.includes(index) && (
                <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>

        {/* Second column */}
        <div className="space-y-4">
          {secondColumn.map((faq, index) => {
            const actualIndex = index + firstColumn.length; // adjust index
            return (
              <div
                key={actualIndex}
                className="border border-gray-200 rounded-lg shadow-sm"
              >
                <button
                  className="flex justify-between items-center w-full p-4 text-left"
                  onClick={() => toggleFAQ(actualIndex)}
                >
                  <span className="font-medium text-gray-900">
                    {faq.question}
                  </span>
                  {openIndexes.includes(actualIndex) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openIndexes.includes(actualIndex) && (
                  <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
