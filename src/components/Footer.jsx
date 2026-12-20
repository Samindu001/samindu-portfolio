
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Heart,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/samindu-chinthana",
    },
    {
      name: "GitHub",
      url: "https://github.com/Samindu001",
    },
  ];

  const scrollToTop = (e) => {
    e.preventDefault();

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#07111f] px-6 py-10">

      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-blue-600/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-7 md:flex-row">

          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <a
              href="#home"
              onClick={scrollToTop}
              className="text-2xl font-bold tracking-wide text-white transition hover:text-blue-400"
            >
              Samindu<span className="text-blue-500">.</span>
            </a>

            <p className="mt-2 text-sm text-gray-500">
              IT Support Engineer | Infrastructure & Systems
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-5"
          >
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-medium text-gray-400 transition hover:text-blue-400"
              >
                {social.name}
                <ArrowUpRight size={14} />
              </a>
            ))}

            {/* Back to Top */}
            <motion.a
              href="#home"
              onClick={scrollToTop}
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/20 transition hover:shadow-blue-500/20"
            >
              <ArrowUp size={19} />
            </motion.a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">

          <p className="text-xs text-gray-500">
            © {currentYear} Samindu Chinthana. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Code2 size={14} className="text-blue-400" />
            <span>Designed & Developed with</span>
            <Heart size={13} className="fill-red-500 text-red-500" />
            <span>by Samindu</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
