"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function FloatingButtons() {
  const pathname = usePathname();
  const isAdminOrLogin = pathname?.startsWith("/admin") || pathname?.includes("/login") || pathname === "/login";

  if (isAdminOrLogin) return null;

  let callNumber = "+919888484310";
  // let whatsappNumber = "919888484310";

  if (pathname?.startsWith("/canada")) {
    callNumber = "+12368855725";
    // whatsappNumber = "12368855725";
  } else if (pathname?.startsWith("/australia")) {
    callNumber = "+61434500077";
    // whatsappNumber = "61434500077";
  }

  return (
    <>
      {/* Floating Call Button */}
      <div className="fixed bottom-20 lg:bottom-10 right-3 lg:right-10 z-[9999]" style={{ zIndex: 9999 }}>
        <Link
          href={`tel:${callNumber}`}
          aria-label={`Call Flymedia Technology at ${callNumber}`}
          className="w-12 h-12 lg:w-16 lg:h-16 bg-[#ffcc33] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 lg:w-8 lg:h-8 text-black fill-current">
            <path d="M6.62 10.79c1.44 2.82 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </Link>
      </div>

      {/* WhatsApp Button */}
      <div className="fixed bottom-4 lg:bottom-10 right-3 lg:right-auto lg:left-10 z-[9999]" style={{ zIndex: 9999 }}>
        <Link
          href="https://api.whatsapp.com/send?phone=919888484310&text=Hi Anuj"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Flymedia Technology on WhatsApp"
          className="flex items-center justify-center lg:justify-start gap-0 lg:gap-3 rounded-full bg-[#15803d] w-12 h-12 lg:w-auto lg:h-auto lg:px-6 lg:py-3 text-white shadow-2xl hover:scale-105 transition-transform"
        >
          <div className="h-7 w-7 lg:h-10 lg:w-10 relative flex-shrink-0">
            <Image
              src="/dropdown-icons/whatsapp_logo.svg"
              alt="WhatsApp"
              fill
              sizes="40px"
            />
          </div>
          <div className="hidden lg:flex flex-col text-left leading-none">
            <span className="text-[11px] text-white/95 font-medium">
              Anuj Gupta | Online
            </span>
            <span className="text-[14px] font-bold text-white">Need Help? Chat with us</span>
          </div>
        </Link>
      </div>
    </>
  );
}
