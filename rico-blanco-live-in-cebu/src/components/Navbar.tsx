import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { scrollToSelector } from '../utils/scroll';

const NAV_LINKS = [
  { label: 'Artist', href: '#artist' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Venue', href: '#venue' },
  { label: 'Merch', href: '#merchandise' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 260) {
        setActiveHref('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for active navigation highlight
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSelector(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-cream/10 bg-obsidian/94 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-obsidian/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-[0.14em] text-cream uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
        >
          Rico Blanco
        </a>

        {/* Concise Single-Line Navigation Links with Active Scroll-Spy */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright ${
                  isActive ? 'text-cream' : 'text-cream-muted hover:text-cream'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute inset-x-0 -bottom-1.5 h-px bg-crimson-bright"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-crimson px-5 py-2 text-xs font-semibold tracking-[0.14em] text-cream uppercase transition-colors duration-150 hover:bg-crimson-bright sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            Inquire
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-cream/15 text-cream transition-colors hover:border-cream/40 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-crimson-bright"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 bg-black/70 backdrop-blur-xs md:hidden"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="relative max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-cream/10 bg-obsidian/98 px-4 py-5 sm:px-6 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`flex min-h-[44px] items-center border-b border-cream/8 text-base font-medium transition-colors hover:text-crimson-bright ${
                        isActive ? 'text-crimson-bright' : 'text-cream'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNavClick('#contact')}
                  className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-crimson px-5 py-3 text-sm font-semibold tracking-wider text-cream uppercase transition-colors hover:bg-crimson-bright"
                >
                  Inquire
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
