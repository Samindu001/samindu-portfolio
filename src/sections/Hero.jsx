
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";

import profileImage from "../assets/profile.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07111f] px-6 pb-20 pt-32"
    >
      {/* Animated Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, 30, 0],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/30 blur-[130px]"
        />

        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, -40, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[130px]"
        />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Intro Label */}
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[2px] w-10 bg-blue-500" />

            <p className="text-sm font-semibold tracking-[0.3em] text-blue-400">
              HELLO, I'M
            </p>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl font-bold leading-tight tracking-tight md:text-7xl"
          >
            Samindu
            <br />

            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Chinthana.
            </span>
          </motion.h1>

          {/* Job Title */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <h2 className="text-2xl font-semibold text-gray-200 md:text-3xl">
              IT Support Engineer
            </h2>

            <Sparkles size={20} className="text-blue-400" />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-8 text-gray-400"
          >
            Technical Support Engineer with hands-on experience
            supporting Linux-based server environments, PABX/IPBX
            platforms and VoIP services. Passionate about system
            administration and IT infrastructure.
          </motion.p>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex items-center gap-2 text-sm text-gray-400"
          >
            <MapPin size={17} className="text-blue-400" />
            Kiriella, Sri Lanka
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
            >
              Explore My Work
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-400"
            >
              Contact Me
            </motion.a>

            <motion.a
              href={`${import.meta.env.BASE_URL}Samindu-Chinthana-CV.pdf`}
              download="Samindu-Chinthana-CV.pdf"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-7 py-4 font-semibold text-blue-300 transition hover:bg-blue-600 hover:text-white"
            >
              Download CV
              <Download size={18} />
            </motion.a>
          </motion.div>

          {/* Expertise */}
          <motion.p
            variants={itemVariants}
            className="mt-8 text-xs tracking-widest text-gray-500"
          >
            LINUX • IT INFRASTRUCTURE • VOIP • SYSTEM SUPPORT
          </motion.p>
        </motion.div>

        {/* RIGHT PROFILE AREA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: "easeOut",
          }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Outer Glow */}
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [0.95, 1.08, 0.95],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-8 rounded-full bg-blue-500/20 blur-3xl"
            />

            {/* Rotating Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-3 rounded-full border border-dashed border-blue-400/40"
            />

            {/* Profile Image */}
            <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-blue-400/60 bg-[#101f35] shadow-[0_0_80px_rgba(37,99,235,0.25)] md:h-96 md:w-96">
              <img
                src={profileImage}
                alt="Samindu Chinthana - IT Support Engineer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Floating Label */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-blue-500/40 bg-[#101f35] px-6 py-3 text-sm font-medium text-blue-300 shadow-xl shadow-blue-500/10"
            >
              IT Infrastructure
            </motion.div>

            {/* Decorative Dot */}
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -right-4 top-10 h-5 w-5 rounded-full border-4 border-[#07111f] bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.9)]"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
