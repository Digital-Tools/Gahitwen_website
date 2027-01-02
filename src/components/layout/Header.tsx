import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "../ui/Logo";
import Button from "../ui/Button";

const navLinks = [
  { to: "/systems", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  // The menu belongs to the history entry it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const isOpen = openAt === location.key;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape closes the menu
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAt(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setOpenAt(null);

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-1.5 text-[0.9375rem] transition-colors duration-200 ${
      isActive
        ? "bg-brown-900/[0.06] text-brown-950"
        : "text-brown-700 hover:text-brown-950 hover:bg-brown-900/[0.04]"
    }`;

  const mobileLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between border-b border-brown-900/10 py-4 text-2xl tracking-tight ${
      isActive ? "text-brown-950" : "text-brown-700"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-4 pr-2 transition-all duration-300 sm:pl-5 ${
          scrolled || isOpen
            ? "border-brown-900/10 bg-white/75 shadow-card backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <NavLink to="/" onClick={closeMenu} aria-label="The Gahitwen LLC — home">
          <Logo />
        </NavLink>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/quote" size="sm" variant="secondary">
            Request a discovery session
            <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-0.5" />
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpenAt(isOpen ? null : location.key)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brown-900 hover:bg-brown-900/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-3 top-[4.75rem] z-40 flex flex-col overflow-y-auto rounded-3xl border border-brown-900/10 bg-white/95 shadow-lift backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-grow flex-col px-6 pt-2" aria-label="Mobile">
              <NavLink to="/" className={mobileLinkClasses} end onClick={closeMenu}>
                Home
              </NavLink>
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={mobileLinkClasses} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="p-6">
              <Button to="/quote" size="lg" className="w-full" onClick={closeMenu}>
                Request a discovery session
                <ArrowRight size={18} />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
