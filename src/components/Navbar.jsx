
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = (e, href) => {
    e.preventDefault();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setActiveSection(href.replace("#", ""));
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#07111f]/95 py-1 shadow-lg shadow-black/20 backdrop-blur-2xl"
          : "border-transparent bg-[#07111f]/70 py-2 backdrop-blur-lg"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => handleScroll(e, "#home")}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="text-2xl font-bold tracking-wide text-white"
        >
          Samindu<span className="text-blue-500">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.replace("#", "");

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-blue-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}

                {isActive && (
                  <motion.div
                    layoutId="activeNavbarIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-blue-500"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Social Links */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="https://github.com/Samindu001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://linkedin.com/in/samindu-chinthana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-white transition hover:border-blue-500/40 hover:bg-blue-500/10 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#07111f]/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="space-y-1 px-6 py-5">
              {navLinks.map((link, index) => {
                const isActive =
                  activeSection === link.href.replace("#", "");

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: index * 0.04,
                    }}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-gray-300 hover:bg-white/5 hover:text-blue-400"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}

              <div className="flex gap-3 border-t border-white/10 pt-5">
                <a
                  href="https://github.com/Samindu001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-lg border border-white/10 py-3 text-center text-sm text-gray-300 transition hover:border-blue-500/40 hover:text-blue-400"
                >
                  GitHub
                </a>

                <a
                  href="https://linkedin.com/in/samindu-chinthana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
