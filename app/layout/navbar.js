'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Projects', href: '/#portfolio' },
    { name: 'Blog', href: '/#blog' },
    { name: 'Contact', href: 'mailto:cesargomez89@gmail.com' },
  ];

  const resumeUrl = 'https://github.com/cesargomez89/resume/releases/download/cv-latest/Cesar_Gomez_Senior_RoR_Engineer.pdf';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'
        }`}
    >
      <div className={`mx-auto max-w-7xl px-6 transition-all duration-300 ${scrolled ? 'bg-[#2a2624]/80 backdrop-blur-md border border-white/5 rounded-full shadow-lg mx-4' : 'bg-transparent'
        }`}>
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-xl font-bold tracking-tighter text-white">
            Cesar<span className="text-[#e32c22]"> / </span>Gomez
          </Link>

          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#d6d3d1]/80 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#e7ad52] transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <a
            href={resumeUrl}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white transition-all bg-white/10 rounded-full hover:bg-white/20 hover:scale-105 border border-white/10"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="md:hidden mx-4 mt-2 p-4 flex flex-col gap-1 bg-[#2a2624]/95 backdrop-blur-md border border-white/5 rounded-3xl shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-2 py-3 text-base font-medium text-[#d6d3d1]/80 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={resumeUrl}
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-4 py-3 text-base font-medium text-white bg-white/10 rounded-full hover:bg-white/20 border border-white/10"
          >
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
