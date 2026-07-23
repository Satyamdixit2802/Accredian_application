"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCategory = {
  id: string;
  label: string;
  items: FaqItem[];
};

const faqCategories: FaqCategory[] = [
  {
    id: "course",
    label: "About the Course",
    items: [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer:
          "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
      },
      {
        question: "What domain specializations are available?",
        answer:
          "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
      },
    ],
  },
  {
    id: "delivery",
    label: "About the Delivery",
    items: [
      {
        question: "What delivery formats are available for corporate training?",
        answer:
          "Accredian offers flexible delivery options including live virtual sessions, in-person workshops, and blended learning models tailored to your team's schedule and location.",
      },
      {
        question: "Can training programs be customized for our organization?",
        answer:
          "Yes. Every program is tailored through skill gap analysis and a customized training plan aligned with your organizational goals and industry requirements.",
      },
    ],
  },
  {
    id: "miscellaneous",
    label: "Miscellaneous",
    items: [
      {
        question: "What is the ideal team size for corporate training?",
        answer:
          "For optimal engagement and collaboration, we recommend cohort sizes between 6 and 24 participants. This range ensures active participation while allowing meaningful group interaction.",
      },
      {
        question: "How do we get started with Accredian?",
        answer:
          "Reach out via our Enquire Now form or email enterprise@accredian.com. Our advisors will connect with you to understand your needs and design a tailored training roadmap.",
      },
    ],
  },
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("miscellaneous");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const activeItems =
    faqCategories.find((category) => category.id === activeCategory)?.items ?? [];

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setOpenIndex(null);
  };

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="mt-20 w-full">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <h2 className="text-left text-3xl font-bold text-gray-900 sm:text-4xl">
          Frequently Asked{" "}
          <span className="text-[#2F80ED]">Questions</span>
        </h2>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-16 xl:gap-24">
          {/* Category tabs */}
          <div className="flex shrink-0 flex-row gap-3 overflow-x-auto pb-1 lg:w-[220px] lg:flex-col lg:overflow-visible">
            {faqCategories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  className={`min-w-[170px] rounded-lg border px-5 py-3 text-left text-[15px] font-medium whitespace-nowrap transition lg:min-w-0 lg:whitespace-normal ${
                    isActive
                      ? "border-gray-200 bg-white text-[#2F80ED] shadow-md"
                      : "border-gray-200 bg-white text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Accordion */}
          <div className="min-w-0 flex-1">
            {activeItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={item.question} className="border-b border-gray-100 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[15px] font-medium text-gray-900 sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-200 ${
                      isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pr-8 text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="#home"
            className="rounded-lg bg-[#2F80ED] px-8 py-2.5 text-base font-medium text-white shadow-sm transition hover:bg-[#2468C8]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
