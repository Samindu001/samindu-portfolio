
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import profileImage from "../assets/profile.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07111f] px-6 pb-16 pt-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-blue-500" />

            <p className="text-sm font-semibold tracking-[0.3em] text-blue-400">
              HELLO, I'M
            </p>
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Samindu
            <br />
            <span className="text-blue-500">
              Chinthana.
            </span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-gray-200 md:text-3xl">
            IT Support Engineer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            Technical Support Engineer with hands-on experience
            supporting Linux-based server environments, PABX/IPBX
            platforms and VoIP services. Passionate about system
            administration and IT infrastructure.
          </p>

          {/* Location */}
          <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
            <MapPin size={17} className="text-blue-400" />
            Kiriella, Sri Lanka
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            {/* Explore Projects */}
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
            >
              Explore My Work
              <ArrowRight size={18} />
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
            </a>

            {/* Download CV */}
            <a
              href={`${import.meta.env.BASE_URL}Samindu-Chinthana-CV.pdf`}
              download="Samindu-Chinthana-CV.pdf"
              className="flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-7 py-4 font-semibold text-blue-300 transition hover:bg-blue-600 hover:text-white"
            >
              Download CV
              <Download size={18} />
            </a>

          </div>

          <p className="mt-8 text-xs tracking-widest text-gray-500">
            LINUX • IT INFRASTRUCTURE • VOIP • SYSTEM SUPPORT
          </p>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Outer Glow */}
            <div className="absolute -inset-5 rounded-full bg-blue-500/20 blur-2xl" />

            {/* Image Frame */}
            <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-blue-500/50 bg-[#101f35] shadow-[0_0_80px_rgba(37,99,235,0.2)] md:h-96 md:w-96">

              <img
                src={profileImage}
                alt="Samindu Chinthana - IT Support Engineer"
                className="h-full w-full object-cover object-center"
              />

            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-blue-500/30 bg-[#101f35] px-6 py-3 text-sm text-blue-300 shadow-xl">
              IT Infrastructure
            </div>

            {/* Decorative Circle */}
            <div className="absolute -right-3 top-10 h-5 w-5 rounded-full border-4 border-[#07111f] bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
