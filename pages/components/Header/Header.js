import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { FiPhoneCall, FiChevronRight } from 'react-icons/fi';
import { HiMenu, HiX } from 'react-icons/hi';
import LinkCall from '../LinkCall';

const Header = ({ locname }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const router = useRouter();

  // Optimized Scroll Listener using requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on route navigation
  useEffect(() => {
    const handleRouteChange = () => setIsOpen(false);
    router.events.on('routeChangeStart', handleRouteChange);
    return () => router.events.off('routeChangeStart', handleRouteChange);
  }, [router]);

  // Click outside listener and scroll lock handling
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Memoize navLinks to prevent recreation on re-renders
  const isBangalore = router.pathname.includes('bangalore');
  const basePrefix = isBangalore ? '/bangalore' : '';

  const navLinks = useMemo(
    () => [
      { name: 'Home', href: locname?.length ? `/${locname}` : '/' },
      { name: 'Blog', href: `${basePrefix}/blog` },
      { name: 'About Us', href: `${basePrefix}/about` },
      { name: 'Contact Us', href: `${basePrefix}/contact-us` },
    ],
    [locname, basePrefix]
  );

  return (
    <>
      {/* Sticky Top Bar with Hardware Acceleration */}
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-all duration-200 transform-gpu border-b border-gray-100/80 ${
          isScrolled ? 'shadow-md shadow-gray-100/50 py-2.5' : 'py-5'
        }`}
      >
        <div className="lg:px-20 px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group focus:outline-none">
            <div className="relative h-10 w-32 sm:h-14 sm:w-44 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src="/DozzyLogo_.webp"
                alt="Dozzy App For Farmhouse Booking"
                fill
                sizes="(max-width: 640px) 128px, 176px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-gray-50/80 p-1.5 rounded-full border border-gray-200/60 shadow-inner">
            {navLinks.map((link) => {
              const isActive = router.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'bg-[#556EE6] text-white shadow-sm font-bold'
                      : 'text-gray-600 hover:text-[#556EE6] hover:bg-gray-100/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Call Action Pill */}
          <div className="hidden lg:flex items-center">
            <div
              onClick={(e) => LinkCall(e, 'tel:9111911162')}
              className="group relative flex items-center gap-3 bg-gradient-to-r from-[#556EE6] to-[#4056c7] hover:from-[#4056c7] hover:to-[#3143a6] text-white px-5 py-2.5 rounded-full cursor-pointer shadow-md shadow-blue-500/20 hover:shadow-lg transition-all duration-200 active:scale-95"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm group-hover:scale-105 transition-transform">
                <FiPhoneCall className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-medium tracking-wider uppercase opacity-85">
                  Booking Help
                </span>
                <span className="text-sm font-extrabold tracking-wide">
                  9111-9111-62
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center">
            <button
              ref={buttonRef}
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2.5 rounded-xl text-gray-700 hover:bg-gray-100 focus:outline-none transition-colors border border-gray-200/60"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <HiX className="w-6 h-6 text-[#556EE6]" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          ref={menuRef}
          className={`fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out transform-gpu ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Content */}
          <div>
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="relative h-9 w-32">
                <Image
                  src="/DozzyLogo_.webp"
                  alt="Dozzy Logo"
                  fill
                  sizes="128px"
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-gray-200/60 text-gray-500 transition-colors"
                aria-label="Close menu"
              >
                <HiX className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 space-y-2">
              <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3 px-2">
                Explore
              </p>
              {navLinks.map((link) => {
                const isActive = router.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center justify-between p-3.5 rounded-xl text-base font-semibold transition-all ${
                      isActive
                        ? 'bg-[#556EE6]/10 text-[#556EE6] font-bold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-[#556EE6]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <FiChevronRight className={`w-5 h-5 ${isActive ? 'text-[#556EE6]' : 'text-gray-400'}`} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-5 border-t border-gray-100 bg-gray-50/50 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                Need Help Booking?
              </p>
              <a
                href="tel:9111911162"
                onClick={(e) => LinkCall(e, 'tel:9111911162')}
                className="flex items-center justify-between p-3.5 bg-white border border-blue-100 rounded-xl shadow-sm text-[#556EE6] hover:bg-blue-50/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#556EE6] text-white flex items-center justify-center shadow-sm">
                    <FiPhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-gray-500 uppercase">Call Support</span>
                    <span className="text-base font-bold text-gray-900">9111-9111-62</span>
                  </div>
                </div>
              </a>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                Cities
              </p>
              <div className="flex gap-2">
                <span className="px-3.5 py-1.5 bg-white text-gray-800 text-xs font-bold rounded-lg border border-gray-200">
                  📍 Hyderabad
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;