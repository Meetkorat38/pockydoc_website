import React, { useState } from "react";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Features", href: "#" },
  { name: "Pricing", href: "#" },
  {
    name: "More",
    dropdown: [
      { name: "About", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
];

const NavBar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-9 py-3 md:py-6">
        {/* Logo */}
        <div className="">
          <img src="/images/Pockydoc_Logo_Black.svg" alt="Logo" className="h-8 md:h-14 lg:h-8" />
        </div>

        {/* Desktop Nav Links & Login */}
        <div className="hidden lg:flex flex-1 items-center justify-between">
          <div className="flex gap-8 ml-12">
            {navLinks.map((link, idx) =>
              link.dropdown ? (
                <div key={idx} className="relative">
                  <button
                    className="font-medium font-sans hover:text-[var(--color-primary)] flex items-center gap-1"
                    onClick={() => setDropdownOpen((open) => !open)}
                  >
                    {link.name}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {dropdownOpen && (
                    <div className="absolute left-0 mt-2 w-32 bg-white rounded shadow-lg py-2 z-50">
                      {link.dropdown.map((item, i) => (
                        <a
                          key={i}
                          href={item.href}
                          className="block px-4 py-2 hover:bg-[var(--color-secondary)]/20 text-gray-700"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={idx}
                  href={link.href}
                  className="font-medium hover:text-[var(--color-primary)]"
                >
                  {link.name}
                </a>
              )
            )}
          </div>
          <button className="ml-8 px-6 py-2 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-secondary)] transition">Register</button>
        </div>

        {/* Mobile/Tablet: Register & Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button className="px-4 py-2 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-secondary)] transition">Register</button>
          <button
            className="ml-2 flex flex-col gap-1 group"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-7 h-1 bg-[var(--color-primary)] rounded transition-all group-hover:bg-[var(--color-secondary)]"></span>
            <span className="block w-7 h-1 bg-[var(--color-primary)] rounded transition-all group-hover:bg-[var(--color-secondary)]"></span>
            <span className="block w-7 h-1 bg-[var(--color-primary)] rounded transition-all group-hover:bg-[var(--color-secondary)]"></span>
          </button>
        </div>
      </div>

      {/* Sidebar for Mobile */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg z-[999] transform transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center bg-white justify-between px-6 py-5 border-b">
          <img src="/images/Pockydoc_Logo_Black.svg" alt="Logo" className="h-10" />
          <button onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <svg className="w-7 h-7 text-[var(--color-primary)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="flex bg-white flex-col gap-2 mt-6 px-6">
          {navLinks.map((link, idx) =>
            link.dropdown ? (
              <div key={idx} className="relative">
                <button
                  className="w-full text-left font-medium py-2 flex items-center gap-1"
                  onClick={() => setDropdownOpen((open) => !open)}
                >
                  {link.name}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
                {dropdownOpen && (
                  <div className="ml-4 mt-1 bg-gray-50 rounded shadow py-1">
                    {link.dropdown.map((item, i) => (
                      <a
                        key={i}
                        href={item.href}
                        className="block px-4 py-2 hover:bg-[var(--color-secondary)]/20 text-gray-700"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={idx}
                href={link.href}
                className="font-sans py-2 block hover:text-[var(--color-primary)]"
                onClick={() => setSidebarOpen(false)}
              >
                {link.name}
              </a>
            )
          )}
          <button className="mt-6 px-4 py-2 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-secondary)] transition">Register</button>
        </div>
      </div>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[998] backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </nav>
  );
};

export default NavBar;
