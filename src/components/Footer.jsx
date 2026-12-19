
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#07111f] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

        <p className="text-sm text-gray-400">
          © {currentYear} Samindu Chinthana. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/samindu-chinthana"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("home")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            aria-label="Back to top"
            className="rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-500"
          >
            <ArrowUp size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
