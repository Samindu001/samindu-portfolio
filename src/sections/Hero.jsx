
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07111f] px-6 pb-16 pt-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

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

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
            <MapPin size={17} className="text-blue-400" />
            Kiriella, Sri Lanka
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
            >
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
            </a>

          </div>

          <p className="mt-8 text-xs tracking-widest text-gray-500">
            LINUX • IT INFRASTRUCTURE • VOIP • SYSTEM SUPPORT
          </p>
        </motion.div>

        {/* Right Profile Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-[#07111f] shadow-[0_0_100px_rgba(37,99,235,0.15)] md:h-96 md:w-96">

            <div className="text-center">
              <h2 className="text-8xl font-bold text-blue-400">
                SC
              </h2>

              <p className="mt-3 text-xs tracking-[0.3em] text-gray-400">
                PROFILE PHOTO
              </p>
            </div>

            <div className="absolute -bottom-4 rounded-full border border-blue-500/30 bg-[#101f35] px-6 py-3 text-sm text-blue-300 shadow-xl">
              IT Infrastructure
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
