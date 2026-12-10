"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';

type NavItem = { id: string; label: string };

const NAV_ITEMS: NavItem[] = [
  { id: 'audience', label: 'Для кого' },
  { id: 'how-it-works', label: 'Как работает' },
  { id: 'features', label: 'Возможности' },
  { id: 'benefits', label: 'Преимущества' },
];

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

/* Hysteresis so the rule never flickers at the threshold. */
const STUCK_ON = 24;
const STUCK_OFF = 8;

/** Tracks whichever section is currently crossing the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .sort((a, b) => a.offsetTop - b.offsetTop);

    if (!sections.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = sections.find((section) => visible.has(section.id));
        setActiveId(current ? current.id : null);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

export default function Header() {
  const [isStuck, setIsStuck] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();
  const activeId = useActiveSection(NAV_IDS);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (value) => {
    setIsStuck((wasStuck) => (value > STUCK_ON ? true : value < STUCK_OFF ? false : wasStuck));
  });

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const scrollToTop = useCallback((event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0 });
  }, []);

  // Lock the page and trap focus while the mobile panel is open.
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    const trigger = menuButtonRef.current;
    const getFocusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);

    getFocusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [isMenuOpen]);

  const panelVariants: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion
        ? { duration: 0.12 }
        : { duration: 0.22, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.03, delayChildren: 0.02 },
    },
    exit: { opacity: 0, y: -6, transition: { duration: 0.12, ease: [0.32, 0.72, 0, 1] } },
  };

  const panelItemVariants: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, transition: { duration: 0.1 } },
  };

  return (
    <header className={`${styles.header} ${isStuck ? styles.headerStuck : ''}`}>
      <div className={styles.inner}>
        <Link href="/" onClick={scrollToTop} className={styles.logo} aria-label="Bronly, в начало">
          <Image src="/b-orange.svg" alt="" width={18} height={24} priority aria-hidden="true" />
          <span>Bronly</span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          <ul>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href="#cta" className={styles.cta}>
            Получить демо
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {isMenuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className={styles.scrim}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={closeMenu}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-panel"
              ref={panelRef}
              className={styles.panel}
              role="dialog"
              aria-modal="true"
              aria-label="Меню"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <nav aria-label="Мобильная навигация">
                <ul>
                  {NAV_ITEMS.map((item) => (
                    <motion.li key={item.id} variants={panelItemVariants}>
                      <a
                        href={`#${item.id}`}
                        className={`${styles.panelLink} ${
                          activeId === item.id ? styles.panelLinkActive : ''
                        }`}
                        aria-current={activeId === item.id ? 'true' : undefined}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.a
                variants={panelItemVariants}
                href="#cta"
                className={styles.panelCta}
                onClick={closeMenu}
              >
                Получить демо
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
