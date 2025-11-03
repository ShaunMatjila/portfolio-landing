"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import { animate } from "motion";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/#about" },
  { name: "My Work", href: "/#work" },
  { name: "Contact", href: "/#contact" }
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/ShaunMatjila",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/shaunmatjila",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  // {
  //   name: "Twitter",
  //   href: "https://twitter.com/yourusername",
  //   icon: (
  //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  //       <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  //     </svg>
  //   ),
  // },
  {
    name: "Email",
    href: "mailto:shaunmatjila@gmail.com",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const connectRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (connectRef.current && !connectRef.current.contains(e.target)) {
        setConnectOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Scroll spy to track active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'work', 'contact'];
      const scrollPosition = window.scrollY;
      const offset = 200; // Offset for navbar and trigger point

      // Check if we're at the top (home/hero section)
      if (scrollPosition < offset) {
        setActiveSection('/');
        return;
      }

      // Find which section is currently most visible
      let active = '';
      let maxVisibility = 0;

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          const viewportTop = scrollPosition + offset;
          const viewportBottom = scrollPosition + window.innerHeight;

          // Calculate how much of the section is visible
          const visibleTop = Math.max(viewportTop, sectionTop);
          const visibleBottom = Math.min(viewportBottom, sectionBottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);

          if (visibleHeight > maxVisibility && scrollPosition >= sectionTop - offset) {
            maxVisibility = visibleHeight;
            active = `/#${sectionId}`;
          }
        }
      });

      if (active) {
        setActiveSection(active);
      } else if (scrollPosition >= offset) {
        // If we've scrolled past the top but no section matches, check the last section
        const lastSection = document.getElementById('contact');
        if (lastSection && scrollPosition + window.innerHeight >= lastSection.offsetTop + lastSection.offsetHeight) {
          setActiveSection('/#contact');
        }
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e, href) => {
    if (href === '/') {
      // Scroll to top for home link
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      setOpen(false);
      return;
    }
    
    if (href.includes('#')) {
      e.preventDefault();
      const hash = href.split('#')[1];
      const element = document.getElementById(hash);
      if (element) {
        const offset = 100; // Account for fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setOpen(false);
  };

  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 lg:px-12 py-4">
        <nav className="bg-slate-800 border border-slate-700 rounded-2xl px-4 lg:px-6 py-3 flex items-center justify-between shadow-lg">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="flex items-center gap-3">
              <img 
                src="/images/logo.png" 
                alt="Shaun Matjila Logo" 
                className="h-10 w-10 object-contain rounded-lg"
              />
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Shaun Matjila
                </span>
                <span className="text-white text-xs font-medium uppercase">
                  Frontend Developer
                </span>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-2">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.href || (pathname === item.href && !activeSection);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={cn(
                    "px-6 py-3 text-sm font-semibold transition-all duration-200 rounded-xl relative",
                    isActive
                      ? "text-white bg-white/10"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu toggle (visible on tablet+mobile: below lg) */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((s) => !s)}
              className="p-2 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              {open ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop: Connect button + Social Media Links (desktop only) */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="relative">
              <Button asChild className="bg-white text-slate-900 hover:bg-gray-100 rounded-lg px-4 py-2 font-bold shadow-md">
                <a
                  href="/Shaun Matjila Resume CV (4).pdf"
                  download="Shaun-Matjila-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200 hover:scale-110"
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    {social.icon}
                    <span className="sr-only">{social.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile/Tablet dropdown menu */}
        {open ? (
          <div
            ref={(element) => {
              if (element) {
                animate(
                  element,
                  { opacity: [0, 1], y: [-20, 0] },
                  { duration: 0.2 }
                );
              }
            }}
            className="lg:hidden"
          >
            <div className="mx-0 mt-3 bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-lg">
              <div
                ref={(element) => {
                  if (element) {
                    animate(
                      element,
                      { opacity: [0, 1] },
                      { duration: 0.2, delay: 0.1 }
                    );
                  }
                }}
                className="flex flex-col gap-2"
              >
                {navigationItems.map((item, index) => (
                  <div
                    key={item.name}
                    ref={(element) => {
                      if (element) {
                        animate(
                          element,
                          { opacity: [0, 1], x: [-20, 0] },
                          { duration: 0.2, delay: index * 0.1 }
                        );
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleSmoothScroll(e, item.href)}
                      className="block px-4 py-3 rounded-lg text-white hover:bg-white/5 font-medium"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}

                {/* Mobile: Connect title and contact/social links (always visible under title) */}
                <div className="pt-3 px-1">
                  <div className="mt-3">
                    <div className="text-white text-sm font-medium px-3 pb-2">
                      Socials
                    </div>
                    <div className="flex flex-col gap-2">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 px-3 py-2 rounded hover:bg-white/5 text-white"
                          onClick={() => setOpen(false)}
                        >
                          <span className="w-5 h-5 text-white">
                            {social.icon}
                          </span>
                          <span>{social.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
