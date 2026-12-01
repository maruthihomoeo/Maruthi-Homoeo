import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NavigationContext } from './navigation-context';

const BASE_URL = 'https://maruthihomoeo.com';

const PAGE_SEO = {
  home: {
    path: '/',
    title: 'Maruthi Homoeo | Pharmacy & Clinic in Rajajinagar, Bengaluru',
    description: 'Maruthi Homoeo Centre Pharmacy & Clinic in Rajajinagar, Bengaluru (560010). Authorized wholesale distributor & retail dispensary for Dr. Reckeweg, Schwabe, SBL, ADEL & Bakson\'s with 1-on-1 doctor consultations.'
  },
  about: {
    path: '/about',
    title: 'About Us | Maruthi Homoeo Centre Pharmacy & Clinic, Rajajinagar',
    description: 'Learn about Maruthi Homoeo Centre in Rajajinagar, Bengaluru—our classical constitutional methodology, three wings (wholesale, retail dispensary, clinic), and authorized German & Indian brand partners.'
  },
  treatments: {
    path: '/treatments',
    title: 'Treatments & Conditions | Maruthi Homoeo, Rajajinagar Bengaluru',
    description: 'Explore gentle, steroid-free homoeopathic care at Maruthi Homoeo for diabetes, kidney stones, hypertension, arthritis, skin, hair fall, allergies, PCOS, thyroid, pediatric & veterinary care.'
  },
  faq: {
    path: '/faq',
    title: 'FAQ | Maruthi Homoeo Centre, Rajajinagar Bengaluru',
    description: 'Frequently asked questions about Maruthi Homoeo pharmacy timings, doctor consultation hours, wholesale medicine orders, courier delivery & classical homoeopathy.'
  },
  contact: {
    path: '/contact',
    title: 'Contact & Order Medicines | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Order genuine German & Indian homoeopathic medicines or book a doctor consultation at Maruthi Homoeo Centre, ESI Hospital Main Rd, Rajajinagar, Bengaluru. Call +91 88619 51616.'
  },
  'privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Privacy Policy for Maruthi Homoeo Centre Pharmacy - Clinic in Rajajinagar, Bengaluru.'
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions | Maruthi Homoeo Centre, Rajajinagar',
    description: 'Terms and Conditions for Maruthi Homoeo Centre Pharmacy - Clinic in Rajajinagar, Bengaluru.'
  }
};

const VALID_PAGES = Object.keys(PAGE_SEO);

function getPageFromLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname !== '/') {
    const slug = pathname.replace(/^\/+/, '');
    if (VALID_PAGES.includes(slug)) {
      return slug;
    }
  }

  // Fallback for legacy #hash links (e.g., /#about -> about)
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (VALID_PAGES.includes(hash)) {
    return hash;
  }

  return 'home';
}

export default function NavigationProvider({ children }) {
  const [activePage, setActivePage] = useState(getPageFromLocation);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [prefilledBooking, setPrefilledBooking] = useState(null);
  const [confirmationModalData, setConfirmationModalData] = useState(null);
  const [isNavigating, setIsNavigating] = useState(true);
  const navTimerRef = useRef(null);

  const triggerPulse = useCallback((duration = 450) => {
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    setIsNavigating(true);
    navTimerRef.current = setTimeout(() => {
      setIsNavigating(false);
    }, duration);
  }, []);

  useEffect(() => {
    // Normalize any legacy hash URL on initial load to clean /route
    const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
    if (rawHash && VALID_PAGES.includes(rawHash)) {
      const targetPath = PAGE_SEO[rawHash].path;
      window.history.replaceState({ page: rawHash }, '', targetPath);
    }

    const initTimer = setTimeout(() => setIsNavigating(false), 500);

    const handlePopState = () => {
      const page = getPageFromLocation();
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      triggerPulse(450);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      clearTimeout(initTimer);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [triggerPulse]);

  useEffect(() => {
    const seo = PAGE_SEO[activePage] || PAGE_SEO.home;
    const canonicalUrl = `${BASE_URL}${seo.path}`;

    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [activePage]);

  const navigateTo = (pageId, options = {}) => {
    const targetPage = VALID_PAGES.includes(pageId) ? pageId : 'home';
    const targetPath = PAGE_SEO[targetPage].path;

    if (options.category) {
      setSelectedCategory(options.category);
    }

    if (options.bookingData) {
      setPrefilledBooking(options.bookingData);
    }

    if (targetPage !== activePage) {
      triggerPulse(450);
    }

    setActivePage(targetPage);

    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== targetPath || window.location.hash) {
      window.history.pushState({ page: targetPage }, '', targetPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NavigationContext.Provider
      value={{
        activePage,
        navigateTo,
        isNavigating,
        selectedCategory,
        setSelectedCategory,
        prefilledBooking,
        setPrefilledBooking,
        confirmationModalData,
        setConfirmationModalData
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}
