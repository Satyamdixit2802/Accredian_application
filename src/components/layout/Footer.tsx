import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  { href: "https://www.facebook.com/accredian", icon: "/svgexport-21.svg", label: "Facebook" },
  { href: "https://www.linkedin.com/company/accredian", icon: "/svgexport-22.svg", label: "LinkedIn" },
  { href: "https://twitter.com/accredian", icon: "/svgexport-23.svg", label: "Twitter" },
  { href: "https://www.instagram.com/accredian", icon: "/svgexport-24.svg", label: "Instagram" },
  { href: "https://www.youtube.com/@accredian", icon: "/svgexport-25.svg", label: "YouTube" },
];

const companyLinks = [
  { href: "./accrdianwork", label: "About" },
  { href: "https://accredian.com/blog", label: "Blog" },
  { href: "https://accredian.com/why-accredian", label: "Why Accredian" },
];

const Footer = () => {
  return (
    <footer className="mt-20 w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Section 1 — logo + social | CTA */}
        <div className="flex flex-col items-center gap-8 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-center sm:items-start">
            <Link href="/" aria-label="Accredian home" className="leading-none">
              <span className="text-[28px] font-bold lowercase tracking-tight text-[#2F80ED]">
                accredian
              </span>
            </Link>
            <p className="mt-1 text-[13px] text-gray-400">credentials that matter</p>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="transition-opacity hover:opacity-70"
                >
                  <Image src={social.icon} alt="" width={20} height={20} aria-hidden />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-end">
            <Link
              href="#home"
              className="rounded-md bg-[#2F80ED] px-5 py-2 text-[15px] font-medium text-white transition hover:bg-[#2468C8]"
            >
              Enquire Now
            </Link>
            <p className="mt-2 text-[13px] text-gray-500">Speak with our Advisor</p>
          </div>
        </div>

        {/* Section 2 — links + contact */}
        <div className="border-y border-gray-200 py-10">
          <div className="flex flex-col items-center gap-10 sm:items-start md:flex-row md:gap-24 lg:gap-40 xl:gap-56">
            <div className="w-full text-center sm:w-auto sm:text-left">
              <h3 className="text-[15px] font-semibold text-gray-900">Accredian</h3>
              <ul className="mt-3 space-y-2">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-gray-600 transition-colors hover:text-[#2F80ED]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full max-w-sm text-center sm:text-left">
              <h3 className="text-[15px] font-semibold text-gray-900">Contact Us</h3>
              <div className="mt-3 space-y-2 text-[14px] text-gray-600">
                <p>
                  Email us:{" "}
                  <Link
                    href="mailto:enterprise@accredian.com"
                    className="text-[#2F80ED] hover:underline"
                  >
                    enterprise@accredian.com
                  </Link>
                </p>
                <p className="leading-relaxed">
                  Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
                  Gurugram, Haryana
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 — copyright */}
        <p className="py-8 text-center text-[12px] leading-relaxed text-gray-500 sm:text-[13px]">
          © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
