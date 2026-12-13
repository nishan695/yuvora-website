import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GridContainer } from './GridContainer';
import { COMPANY_INFO, NAVIGATION_LINKS } from '../../data/company';
import { EASE_ARCHITECTURAL } from '../motion/motionConfig';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-rule-light)] bg-[var(--color-paper)]">
      <GridContainer>
        <div className="flex h-16 items-center justify-between sm:h-20">
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
            aria-label="YUVORA TECH Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}favicon.png`}
              alt="YUVORA TECH"
              className="block h-auto w-[176px] max-w-none shrink-0 object-contain object-left sm:w-[196px] lg:w-[216px]"
            />
          </NavLink>

          <nav className="hidden h-full items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
            {NAVIGATION_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative flex h-full items-center font-sans text-[14px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--color-charcoal)]'
                      : 'text-[var(--color-slate-muted)] hover:text-[var(--color-charcoal)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-rule"
                        transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--color-brand)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <span className="hidden text-[13px] font-normal text-[var(--color-slate-muted)] xl:inline-flex xl:items-center xl:gap-2">
              <span className="h-1.5 w-1.5 bg-[var(--color-brand)]" aria-hidden="true" />
              {COMPANY_INFO.origin}
            </span>
            <NavLink
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-[2px] border border-[var(--color-charcoal)] bg-[var(--color-charcoal)] px-4 py-2 font-sans text-[14px] font-medium text-[var(--color-paper)] transition-colors duration-200 hover:border-[var(--color-brand-strong)] hover:bg-[var(--color-brand-strong)]"
            >
              <span>Contact us</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </NavLink>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-rule-light)] text-[var(--color-charcoal)] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </GridContainer>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
            id="mobile-navigation"
            className="overflow-hidden border-t border-[var(--color-rule-light)] bg-[var(--color-paper)] lg:hidden"
          >
            <GridContainer className="py-4">
              <nav className="flex flex-col divide-y divide-[var(--color-rule-light)]" aria-label="Mobile">
                {NAVIGATION_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-3.5 font-sans text-[15px] font-medium ${
                        isActive ? 'text-[var(--color-brand-strong)]' : 'text-[var(--color-charcoal)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </GridContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
