import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Journal", href: "#journal" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-elegant ${
          scrolled ? "bg-parchment/90 backdrop-blur-md border-b border-taupe/15" : "bg-transparent"
        }`}
      >
        <div className="container-edge flex items-center justify-between h-20 md:h-24">
          <a href="#home" className="font-display text-xl md:text-2xl tracking-wide text-ink">
            Dhaka Elegance
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink/80 hover:text-ink relative group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-brass transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium border border-ink/25 px-5 py-2.5 hover:bg-ink hover:text-parchment transition-colors duration-300"
            >
              Book a Consultation
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 w-7"
            >
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-full bg-ink" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-ink text-parchment flex flex-col"
          >
            <div className="container-edge flex items-center justify-between h-20">
              <span className="font-display text-xl tracking-wide">Dhaka Elegance</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <nav className="flex-1 container-edge flex flex-col justify-center gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-4xl py-2 border-b border-parchment/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="container-edge pb-10">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 border border-parchment/30 px-6 py-3 text-sm"
              >
                Book a Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
