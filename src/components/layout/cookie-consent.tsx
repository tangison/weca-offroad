'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

/**
 * Cookie consent banner.
 *
 * Weca Offroad Centre does not run Google Analytics, Meta Pixel, or any
 * marketing tracker. The Cookie Policy at /legal/cookies explains that we
 * only have first-party cookies (theme, form state) and third-party embed
 * cookies (Google Maps, Google Reviews, Facebook) that fire when you
 * interact with those widgets.
 *
 * This banner:
 *   1. Shows once per visitor (stored in localStorage).
 *   2. Links to /legal/cookies so the visitor can read the policy.
 *   3. Has "Accept" and "Decline" buttons that just dismiss the banner.
 *      We don't actually gate the embeds on consent because the cookie
 *      policy explains they only fire on direct interaction.
 *   4. Is fully accessible: role="dialog", aria-labelledby, keyboard
 *      dismiss with Escape, focusable buttons.
 *
 * If we add a real tracker later (Vercel Analytics is privacy-friendly
 * and needs no consent), this banner should be upgraded to gate the
 * tracker's initialization on the visitor's choice.
 */
const STORAGE_KEY = 'weca-cookie-consent-v1';

export function CookieConsent() {
  // Default to hidden; we flip to visible inside an effect after
  // reading localStorage. This avoids SSR/CSR hydration mismatch.
  const [visible, setVisible] = useState(false);

  // Initial mount: check localStorage and decide whether to show.
  useEffect(() => {
    let shouldShow = true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) shouldShow = false;
    } catch {
      // localStorage unavailable (private mode); show the banner so the
      // visitor at least sees the disclosure.
    }
    if (shouldShow) {
      // Defer the visibility flip to a microtask so we are not calling
      // setState synchronously inside the effect body.
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Escape key dismisses the banner.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice: 'declined', at: Date.now() }));
        } catch {
          // Ignore storage errors.
        }
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: Date.now() }));
    } catch {
      // Ignore storage errors.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-[#2A2A2A] bg-[#0D0D0D]/95 backdrop-blur-sm animate-in slide-in-from-bottom duration-300"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-sm border border-[#2A2A2A] bg-[#0D0D0D] p-0.5">
            <Image
              src="/images/logo.webp"
              alt="Weca Offroad Centre"
              fill
              sizes="28px"
              className="object-contain"
            />
          </div>
          <div className="min-w-0">
            <span id="cookie-consent-title" className="sr-only">
              Cookies and local storage on this site
            </span>
            <p id="cookie-consent-desc" className="text-[11px] leading-snug text-[#D4D4D4] sm:text-xs">
              Uses browser storage for your quote basket and comparison list, plus third-party embeds when clicked. No ad trackers.{' '}
              <Link href="/legal/cookies" className="text-[#E67E22] hover:underline">
                Cookie Policy
              </Link>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            onClick={() => handleChoice('declined')}
            variant="outline"
            className="h-8 border-[#3A3A3A] bg-transparent px-3.5 text-[10px] font-accent font-semibold uppercase tracking-wider text-[#F5F5F5] hover:border-[#E67E22] hover:bg-[#1A1A1A]"
          >
            Decline
          </Button>
          <Button
            onClick={() => handleChoice('accepted')}
            className="h-8 bg-[#E67E22] px-3.5 text-[10px] font-accent font-semibold uppercase tracking-wider text-[#0D0D0D] hover:bg-[#F39C12]"
          >
            Accept
          </Button>
          <Button
            onClick={() => handleChoice('declined')}
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#A0A0A0] hover:bg-transparent hover:text-[#F5F5F5]"
            aria-label="Close cookie banner"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

