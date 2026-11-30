import React, { useState, useEffect, useRef } from 'react';
import { useNavigation, getPageHref } from '../../context';
import BrandLogo from '../common/BrandLogo';

export default function Header() {
  const { activePage, navigateTo } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isRevealingMenu, setIsRevealingMenu] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const revealTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const diff = currentY - lastScrollY.current;

        if (currentY < 60) {
          setIsVisible(true);
        } else if (diff > 6 && !mobileMenuOpen) {
          setIsVisible(false);
        } else if (diff < -6) {
          setIsVisible(true);
        }

        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'treatments', label: 'Treatments' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const closeMenuWithReveal = () => {
    if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    setMobileMenuOpen(false);
    setIsRevealingMenu(true);
    revealTimerRef.current = setTimeout(() => {
      setIsRevealingMenu(false);
      revealTimerRef.current = null;
    }, 520);
  };

  const handleToggleMenu = () => {
    if (mobileMenuOpen) {
      closeMenuWithReveal();
    } else {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
      setIsRevealingMenu(false);
      setMobileMenuOpen(true);
    }
  };

  const handleNavClick = (pageId) => {
    navigateTo(pageId);
    if (mobileMenuOpen) {
      closeMenuWithReveal();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-alabaster/95 backdrop-blur border-b border-sand transition-all duration-300 ease-in-out ${
        isVisible || mobileMenuOpen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href={getPageHref('home')}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Maruthi Homoeo Home"
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none transition-transform hover:scale-[1.01]"
        >
          <BrandLogo variant="dark" size="md" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={getPageHref(link.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link py-1 hover:text-saffron-600 transition-colors cursor-pointer ${
                  isActive ? 'active text-sage-700 font-semibold border-b-2 border-saffron-500' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* CTA & Custom Animated Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex btn-primary"
          >
            Enquire / Order Medicines
          </button>
          <button
            type="button"
            onClick={handleToggleMenu}
            className={`md:hidden p-2 rounded-xl transition-colors focus:outline-none cursor-pointer ${
              mobileMenuOpen ? 'bg-saffron-50/70' : 'hover:bg-sage-50/70'
            }`}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`hamburger-icon relative w-5 h-5 flex items-center ${
                mobileMenuOpen ? 'is-open' : isRevealingMenu ? 'is-revealing' : ''
              }`}
              aria-hidden="true"
            >
              <span className="hamburger-bar hamburger-bar-1" />
              <span className="hamburger-bar hamburger-bar-2" />
              <span className="hamburger-bar hamburger-bar-3" />
            </span>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? 'max-h-96 opacity-100 border-t border-sand' : 'max-h-0 opacity-0'
        } bg-alabaster`}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={getPageHref(link.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`mobile-nav-link w-full text-left block px-3 py-2 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-saffron-50 text-saffron-600 border-l-4 border-saffron-500 font-semibold'
                    : 'text-ink hover:bg-sage-50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full btn-primary"
            >
              Enquire / Order Medicines
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
