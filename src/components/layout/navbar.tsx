'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, MessageCircle, Mail, Search } from 'lucide-react';
import { businessInfo } from '@/lib/data';
import { SHOP_CATEGORIES } from '@/lib/shop-catalog';
import { SearchDialog } from '@/components/ui/search-dialog';
import { ProtectedEmail } from '@/components/ui/protected-email';

// TikTok Icon
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/services', label: 'Services' },
];

const moreLinks = [
  { href: '/testimonials', label: 'Reviews' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const moreDropdownRef = useRef<HTMLDivElement>(null);
  const moreHoverTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(event.target as Node)) {
        setIsMoreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on link click
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsMobileShopOpen(false);
    setIsMobileMoreOpen(false);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close dropdowns on escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMoreDropdownOpen(false);
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // More hover handlers with delay
  const handleMoreMouseEnter = () => {
    if (moreHoverTimeout.current) {
      clearTimeout(moreHoverTimeout.current);
    }
    setIsMoreDropdownOpen(true);
  };

  const handleMoreMouseLeave = () => {
    moreHoverTimeout.current = setTimeout(() => {
      setIsMoreDropdownOpen(false);
    }, 150);
  };

  const isActive = (href: string) => pathname === href;

  const shopNavCategories = SHOP_CATEGORIES.filter((category) => category.id !== 'all');

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Nav row - carries the scroll-state bg/padding */}
        <div
          className={`transition-all duration-200 ${
            isScrolled
              ? 'bg-[#0D0D0D]/98 backdrop-blur-sm border-b border-[#2A2A2A] py-3'
              : 'bg-transparent py-4'
          }`}
        >
        <nav className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-10">
              <div className="relative h-12 w-32 md:h-14 md:w-36 lg:h-16 lg:w-44">
                <Image
                  src="/images/logo.webp"
                  alt="Weca Offroad Centre"
                  fill
                  sizes="(max-width: 768px) 128px, (max-width: 1024px) 144px, 176px"
                  loading="eager"
                  className="object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-xs font-accent uppercase tracking-wider transition-colors ${
                      isActive(link.href) || (link.href === '/shop' && pathname.startsWith('/shop'))
                        ? 'text-[#E67E22]'
                        : 'text-[#F5F5F5] hover:text-[#E67E22]'
                    }`}
                  >
                  {link.label}
                </Link>
              ))}

              {/* More Dropdown */}
              <div 
                className="relative" 
                ref={moreDropdownRef}
                onMouseEnter={handleMoreMouseEnter}
                onMouseLeave={handleMoreMouseLeave}
              >
                <button
                  onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
                  className={`flex items-center gap-1 px-4 py-2 text-xs font-accent uppercase tracking-wider transition-colors ${
                    moreLinks.some(l => isActive(l.href))
                      ? 'text-[#E67E22]'
                      : 'text-[#F5F5F5] hover:text-[#E67E22]'
                  }`}
                  aria-expanded={isMoreDropdownOpen}
                  aria-haspopup="true"
                >
                  More
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-150 ${
                      isMoreDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-muted-foreground hover:text-[#F5F5F5] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="btn-pill inline-flex items-center justify-center bg-[#E67E22] hover:bg-[#F39C12] text-[#0D0D0D] font-accent font-semibold uppercase tracking-wider text-xs px-6 py-3 transition-colors"
              >
                Get A Quote
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-muted-foreground hover:text-[#F5F5F5] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[#F5F5F5] hover:text-[#E67E22] transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </nav>
        </div>
      </header>

      {/* Desktop More Dropdown */}
      <AnimatePresence>
        {isMoreDropdownOpen && (
          <motion.div
            ref={moreDropdownRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
            className="fixed top-[68px] right-[calc((100vw-1280px)/2+32px)] z-40 hidden lg:block"
            onMouseEnter={handleMoreMouseEnter}
            onMouseLeave={handleMoreMouseLeave}
          >
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-2 min-w-[160px]">
              {moreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMoreDropdownOpen(false)}
                  className={`block px-4 py-3 text-sm transition-colors ${
                    isActive(link.href)
                      ? 'text-[#E67E22] bg-[#2A2A2A]'
                      : 'text-muted-foreground hover:text-[#F5F5F5] hover:bg-[#2A2A2A]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Off-Canvas Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40 lg:hidden bg-[#0D0D0D]/95"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs z-50 lg:hidden bg-[#0D0D0D] border-l border-[#2A2A2A] flex flex-col"
            >
              {/* Top */}
              <div className="flex items-center justify-between p-4 border-b border-[#2A2A2A]">
                <Link href="/" onClick={handleLinkClick}>
                  <div className="relative h-10 w-28">
                    <Image
                      src="/images/logo.webp"
                      alt="Weca Offroad Centre"
                      fill
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#F5F5F5] hover:text-[#E67E22] transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto py-4 px-2">
                <ul className="space-y-1">
                  {navLinks.map((link) => {
                    if (link.label === 'Shop') {
                      return (
                        <li key={link.href}>
                          <button
                            onClick={() => setIsMobileShopOpen(!isMobileShopOpen)}
                            className={`w-full flex items-center justify-between py-3 px-4 text-left text-base font-accent uppercase tracking-wider transition-colors ${
                              pathname.startsWith('/shop')
                                ? 'text-[#E67E22]'
                                : 'text-[#F5F5F5] hover:text-[#E67E22]'
                            }`}
                          >
                            {link.label}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-150 ${
                                isMobileShopOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {isMobileShopOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="overflow-hidden pl-2"
                              >
                                {shopNavCategories.map((category) => (
                                  <li key={category.id}>
                                    <Link
                                      href={`/shop?category=${category.id}`}
                                      onClick={handleLinkClick}
                                      className="block py-2.5 px-4 text-muted-foreground hover:text-[#F5F5F5] transition-colors text-sm"
                                    >
                                      {category.label}
                                    </Link>
                                  </li>
                                ))}
                                <li>
                                  <Link
                                    href="/shop"
                                    onClick={handleLinkClick}
                                    className="block py-2.5 px-4 text-[#E67E22] font-medium text-sm"
                                  >
                                    View All Flagship Gear
                                  </Link>
                                </li>
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={handleLinkClick}
                          className={`block py-3 px-4 text-base font-accent uppercase tracking-wider transition-colors ${
                            isActive(link.href)
                              ? 'text-[#E67E22]'
                              : 'text-[#F5F5F5] hover:text-[#E67E22]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}

                  {/* More Section */}
                  <li>
                    <button
                      onClick={() => setIsMobileMoreOpen(!isMobileMoreOpen)}
                      className={`w-full flex items-center justify-between py-3 px-4 text-left text-base font-accent uppercase tracking-wider transition-colors ${
                        moreLinks.some(l => isActive(l.href))
                          ? 'text-[#E67E22]'
                          : 'text-[#F5F5F5] hover:text-[#E67E22]'
                      }`}
                    >
                      More
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          isMobileMoreOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isMobileMoreOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="overflow-hidden pl-2"
                        >
                          {moreLinks.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={handleLinkClick}
                                className={`block py-2.5 px-4 text-sm transition-colors ${
                                  isActive(link.href)
                                    ? 'text-[#E67E22]'
                                    : 'text-muted-foreground hover:text-[#F5F5F5]'
                                }`}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                </ul>
              </nav>

              {/* Bottom */}
              <div className="border-t border-[#2A2A2A] p-4 space-y-3">
                <Link href="/contact" onClick={handleLinkClick} className="block">
                  <button className="btn-pill w-full bg-[#E67E22] hover:bg-[#F39C12] text-[#0D0D0D] font-accent font-semibold uppercase tracking-wider text-sm py-3 transition-colors">
                    Get A Quote
                  </button>
                </Link>

                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={`tel:${businessInfo.phone[0].replace(/\s/g, '')}`}
                    className="flex flex-col items-center gap-1 py-3 bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="text-[10px] font-accent uppercase">Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${businessInfo.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 py-3 bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-[10px] font-accent uppercase">WhatsApp</span>
                  </a>
                  <ProtectedEmail className="flex flex-col items-center gap-1 py-3 bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors">
                    <Mail className="w-4 h-4" />
                    <span className="text-[10px] font-accent uppercase">Email</span>
                  </ProtectedEmail>
                </div>

                {/* Social */}
                <div className="flex justify-center gap-2 pt-2">
                  <a
                    href={businessInfo.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href={businessInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" strokeWidth="2" />
                      <circle cx="12" cy="12" r="4" strokeWidth="2" />
                    </svg>
                  </a>
                  <a
                    href={businessInfo.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center bg-[#1A1A1A] text-muted-foreground hover:text-[#E67E22] transition-colors"
                    aria-label="TikTok"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Dialog */}
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
