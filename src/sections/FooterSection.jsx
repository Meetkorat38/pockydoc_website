import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";

const FooterSection = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const footerRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <footer className="footer-section w-full bg-white/80 backdrop-blur-md border-t border-gray-200 md:pt-16 pt-10 pb-5 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-0">
        {/* Logo and Socials */}
        <div className="flex flex-col md:flex-row items-center gap-5 md:gap-10">
          <img
            src="/images/Pockydoc_Logo_Black.svg"
            alt="PockyDoc Logo"
            className="h-12"
          />
          
        </div>
        {/* Newsletter */}
        <div className="flex-1 max-w-xl mx-auto md:mx-0">
          <h2 className="text-lg font-bold mb-2 text-[var(--color-primary)]">
            Stay in the loop
          </h2>
          <form className="flex bg-white rounded-full shadow border border-gray-200 overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 outline-none text-base font-sans placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="bg-[var(--color-primary)] text-white px-6 py-3 font-bold hover:bg-[var(--color-secondary)] transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      {/* Copyright and Legal */}
      <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
        <p>© 2025 PockyDoc. All rights reserved.</p>
        <div className="flex gap-5">
          <a
            href="#"
            className="hover:text-[var(--color-primary)] transition"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-[var(--color-primary)] transition"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
