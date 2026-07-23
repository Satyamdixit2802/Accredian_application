"use client";

import { ChevronRight, Headset } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const testimonials = [
  {
    logo: "/Artboard 1.svg",
    alt: "ADP logo",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    logo: "/bayer.svg",
    alt: "Bayer logo",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    logo: "/hcl.png",
    alt: "HCL logo",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];

const Testimonials = () => {
  const [activePage, setActivePage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(2);

  useEffect(() => {
    const updateItemsPerPage = () => {
      setItemsPerPage(window.innerWidth < 768 ? 1 : 2);
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  useEffect(() => {
    if (activePage >= totalPages) {
      setActivePage(Math.max(0, totalPages - 1));
    }
  }, [activePage, totalPages]);

  const visibleTestimonials = testimonials.slice(
    activePage * itemsPerPage,
    activePage * itemsPerPage + itemsPerPage
  );

  return (
    <section id="testimonials" className="mt-20 w-full">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <h2 className="text-3xl font-bold capitalize sm:text-4xl">
            Testimonials from <span className="text-[#2F80ED]">Our Partners</span>
          </h2>
          <p className="text-base capitalize text-gray-600 sm:text-lg">
            What <span className="text-[#2F80ED]">Our Clients</span> Are Saying
          </p>
        </div>

        {/* Carousel cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleTestimonials.map((item) => (
            <article
              key={item.alt + item.quote.slice(0, 20)}
              className="flex min-h-[220px] flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
            >
              <div className="mb-6 h-10">
                <Image
                  src={item.logo}
                  alt={item.alt}
                  width={100}
                  height={40}
                  className="h-10 w-auto object-contain object-left"
                />
              </div>
              <p className="text-[15px] leading-relaxed text-gray-600 sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to testimonial page ${index + 1}`}
              onClick={() => setActivePage(index)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                activePage === index ? "bg-[#2F80ED]" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* CTA banner */}
        <div
          className="relative mt-12 overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-10 lg:px-12"
          style={{
            background:
              "radial-gradient(circle at 75% 50%, rgba(255,255,255,0.12) 0%, transparent 45%), radial-gradient(circle at 65% 80%, rgba(255,255,255,0.08) 0%, transparent 40%), #1E73EA",
          }}
        >
          <div className="relative z-10 flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <div className="flex shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-sm">
              <Headset className="h-7 w-7 text-[#2F80ED]" strokeWidth={1.75} />
            </div>

            <div className="max-w-xl lg:flex-1">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Want to Learn More About Our Training Solutions?
              </h3>
              <p className="mt-1 text-sm text-blue-100 sm:text-base">
                Get Expert Guidance for Your Team&apos;s Success!
              </p>
            </div>

            <Link
              href="mailto:enterprise@accredian.com"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-6 py-2.5 text-[15px] font-semibold text-[#2F80ED] transition hover:bg-blue-50"
            >
              Contact Us
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
