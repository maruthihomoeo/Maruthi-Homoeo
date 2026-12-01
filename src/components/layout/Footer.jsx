import React from 'react';
import { useNavigation, getPageHref } from '../../context';
import { CLINIC_INFO } from '../../data/clinicData';
import BrandLogo from '../common/BrandLogo';

const currentYear = 2026;

export default function Footer() {
  const { activePage, navigateTo } = useNavigation();

  return (
    <footer
      className={`bg-sage-900 text-sage-200 ${
        activePage === 'home' ? 'mt-0' : 'mt-16'
      } border-t-4 border-saffron-500`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 sm:py-12">
        {/* Main grid: structured centered sections on mobile, 12-col layout on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10">

          {/* Col 1: Logo + Tagline (lg: 4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col items-center sm:items-start gap-3">
            <a
              href={getPageHref('home')}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              aria-label="Maruthi Homoeo Home"
              className="inline-block cursor-pointer focus:outline-none"
            >
              <BrandLogo variant="light" size="lg" />
            </a>
            <p className="text-xs text-sage-200 leading-relaxed max-w-xs text-center sm:text-left">
              Licensed homoeopathic pharmacy, wholesale distributor, veterinary stockist &amp; clinic in Rajajinagar, Bengaluru.
            </p>
            <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-sage-700/70 to-transparent mt-2 sm:hidden" />
          </div>

          {/* Col 2: Quick Links (lg: 2 cols) — wrapped multi-column grid on mobile */}
          <div className="lg:col-span-2 flex flex-col items-center sm:items-start space-y-3.5">
            <div className="flex flex-col items-center sm:items-start space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</p>
              <span className="w-10 h-0.5 bg-saffron-500 rounded-full" />
            </div>

            <ul className="flex flex-wrap justify-center sm:flex-col sm:items-start gap-x-7 gap-y-2.5 sm:gap-y-2 text-sm text-sage-200 max-w-xs sm:max-w-none">
              {[
                { label: 'Home', page: 'home' },
                { label: 'About Us', page: 'about' },
                { label: 'Treatments', page: 'treatments' },
                { label: 'FAQ', page: 'faq' },
                { label: 'Contact Us', page: 'contact' },
              ].map(({ label, page }) => (
                <li key={page}>
                  <a
                    href={getPageHref(page)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(page);
                    }}
                    className="hover:text-saffron-400 transition-colors cursor-pointer text-center sm:text-left font-medium sm:font-normal"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-saffron-500/40 to-transparent pt-2 sm:hidden" />
          </div>

          {/* Col 3: Pharmacy & Clinic Hours + Address (lg: 3 cols) */}
          <div className="lg:col-span-3 rounded-2xl bg-sage-800/45 border border-sage-700/50 p-4 sm:p-0 sm:bg-transparent sm:border-0 sm:rounded-none flex flex-col items-center sm:items-start space-y-3 text-sm">
            <div className="flex flex-col items-center sm:items-start space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-white">Pharmacy &amp; Clinic</p>
              <span className="w-10 h-0.5 bg-saffron-500 rounded-full" />
            </div>

            <p className="text-sage-200 text-xs leading-relaxed text-center sm:text-left max-w-xs">
              {CLINIC_INFO.address.shop}, {CLINIC_INFO.address.street},<br />
              {CLINIC_INFO.address.area}, {CLINIC_INFO.city} – {CLINIC_INFO.address.pincode}
            </p>

            <div className="space-y-1 pt-0.5 flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-saffron-400 shrink-0 animate-pulse" />
                <span className="text-white font-semibold">Mon – Sat: {CLINIC_INFO.timings.pharmacy}</span>
              </div>
              <p className="text-xs text-saffron-400 sm:pl-4">{CLINIC_INFO.timings.closed}</p>
            </div>
          </div>

          {/* Col 4: Contact Us (lg: 3 cols) */}
          <div className="lg:col-span-3 rounded-2xl bg-sage-800/45 border border-sage-700/50 p-4 sm:p-0 sm:bg-transparent sm:border-0 sm:rounded-none flex flex-col items-center sm:items-start space-y-3.5 text-sm">
            <div className="flex flex-col items-center sm:items-start space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</p>
              <span className="w-10 h-0.5 bg-saffron-500 rounded-full" />
            </div>

            <div className="w-full space-y-2.5 flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="w-7 h-7 rounded-xl bg-saffron-500/15 border border-saffron-500/35 text-saffron-400 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="text-sage-200 hover:text-white transition-colors font-medium"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                  <a
                    href={`tel:${CLINIC_INFO.phoneSecondaryRaw}`}
                    className="text-sage-200 hover:text-white transition-colors font-medium"
                  >
                    {CLINIC_INFO.phoneSecondary}
                  </a>
                </div>
              </div>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2.5 text-sage-200 hover:text-white transition-colors text-xs group"
              >
                <span className="w-7 h-7 rounded-xl bg-saffron-500/15 border border-saffron-500/35 text-saffron-400 flex items-center justify-center shrink-0 group-hover:bg-saffron-500 group-hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <span className="font-medium break-all">{CLINIC_INFO.email}</span>
              </a>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sage-200 hover:text-white transition-colors text-xs group"
              >
                <span className="w-7 h-7 rounded-xl bg-sage-600/35 border border-sage-400/35 text-sage-200 flex items-center justify-center shrink-0 group-hover:bg-sage-600 group-hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
                <span className="font-medium">WhatsApp Us</span>
              </a>

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-saffron-400 hover:text-white transition-colors text-xs group"
              >
                <span className="w-7 h-7 rounded-xl bg-saffron-500/15 border border-saffron-500/35 text-saffron-400 flex items-center justify-center shrink-0 group-hover:bg-saffron-500 group-hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="font-medium">Google Maps &rarr;</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-8 sm:mt-10 pt-5 border-t border-sage-800/80">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sage-200">
            {/* Clean non-repetitive copyright */}
            <p className="text-center sm:text-left">
              © {currentYear} {CLINIC_INFO.shortName}. All rights reserved. · {CLINIC_INFO.locality}, {CLINIC_INFO.city}.
            </p>

            {/* Legal links */}
            <div className="flex items-center gap-4">
              <a
                href={getPageHref('privacy-policy')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('privacy-policy');
                }}
                className="hover:text-white transition-colors cursor-pointer underline underline-offset-2"
              >
                Privacy Policy
              </a>
              <span className="text-sage-200">|</span>
              <a
                href={getPageHref('terms')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('terms');
                }}
                className="hover:text-white transition-colors cursor-pointer underline underline-offset-2"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
