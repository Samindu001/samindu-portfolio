
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
  Server,
  Network,
  Activity,
  Phone,
  Database,
  ShieldCheck,
  Terminal,
  Wifi,
  Cpu,
  HardDrive,
  Router,
  Monitor,
  CheckCircle2,
} from "lucide-react";

import profileImage from "../assets/profile.png";

/* ---------------- ANIMATION VARIANTS ---------------- */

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

/* ---------------- TERMINAL COMMANDS ---------------- */

const terminalCommands = [
  {
    command: "systemctl status ssh",
    output: "SSH service active",
  },
  {
    command: "systemctl status asterisk",
    output: "Asterisk service running",
  },
  {
    command: "uptime",
    output: "System operational",
  },
  {
    command: "df -h",
    output: "Storage check completed",
  },
];

/* ---------------- MONITORING DATA ---------------- */

const monitoringData = [
  {
    label: "CPU",
    value: "42%",
    width: "42%",
    icon: Cpu,
  },
  {
    label: "RAM",
    value: "68%",
    width: "68%",
    icon: Database,
  },
  {
    label: "Disk",
    value: "35%",
    width: "35%",
    icon: HardDrive,
  },
];

/* ---------------- NETWORK NODES ---------------- */

const networkNodes = [
  {
    label: "Server",
    icon: Server,
    x: "50%",
    y: "8%",
  },
  {
    label: "Firewall",
    icon: ShieldCheck,
    x: "15%",
    y: "48%",
  },
  {
    label: "Router",
    icon: Router,
    x: "85%",
    y: "48%",
  },
  {
    label: "Clients",
    icon: Monitor,
    x: "50%",
    y: "88%",
  },
];

/* ---------------- HERO COMPONENT ---------------- */

const Hero = () => {
  const [terminalIndex, setTerminalIndex] = useState(0);
  const [showOutput, setShowOutput] = useState(false);

  // Terminal typing cycle
  useEffect(() => {
    const outputTimer = setTimeout(() => {
      setShowOutput(true);
    }, 1800);

    const nextCommandTimer = setTimeout(() => {
      setTerminalIndex((prev) => (prev + 1) % terminalCommands.length);
      setShowOutput(false);
    }, 4200);

    return () => {
      clearTimeout(outputTimer);
      clearTimeout(nextCommandTimer);
    };
  }, [terminalIndex]);

  const currentCommand = terminalCommands[terminalIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07111f] px-6 pb-20 pt-32"
    >
      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Blue glow */}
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

        {/* Cyan glow */}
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

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Data particles */}
        {[...Array(12)].map((_, index) => (
          <motion.div
            key={index}
            animate={{
              opacity: [0, 0.7, 0],
              y: [0, -300],
            }}
            transition={{
              duration: 7 + (index % 4) * 2,
              repeat: Infinity,
              delay: index * 0.7,
              ease: "linear",
            }}
            className="absolute bottom-0 h-1 w-1 rounded-full bg-cyan-400"
            style={{
              left: `${8 + index * 8}%`,
            }}
          />
        ))}
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* ================= LEFT CONTENT ================= */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          {/* Intro */}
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
            className="text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl"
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

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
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

        {/* ================= RIGHT VISUAL AREA ================= */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: "easeOut",
          }}
          className="relative flex min-h-[570px] items-center justify-center sm:min-h-[650px]"
        >

          {/* Background network connections */}
          <svg
            viewBox="0 0 500 500"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            fill="none"
          >
            <motion.path
              d="M250 65 L80 250 L250 435 L420 250 Z"
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="5 8"
              animate={{ strokeDashoffset: [0, -52] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.path
              d="M250 65 L250 435 M80 250 L420 250"
              stroke="#22d3ee"
              strokeWidth="1"
              strokeDasharray="4 9"
              animate={{ strokeDashoffset: [0, 52] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.circle
              cx="250"
              cy="250"
              r="175"
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="3 9"
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ transformOrigin: "250px 250px" }}
            />
          </svg>

          {/* Floating Profile */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10"
          >

            {/* Profile glow */}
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

            {/* Rotating rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-3 rounded-full border border-dashed border-blue-400/40"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-7 rounded-full border border-cyan-400/20"
            />

            {/* Profile image */}
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-blue-400/60 bg-[#101f35] shadow-[0_0_80px_rgba(37,99,235,0.25)] sm:h-80 sm:w-80 md:h-80 md:w-80 lg:h-96 lg:w-96">
              <img
                src={profileImage}
                alt="Samindu Chinthana - IT Support Engineer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* IT label */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-blue-500/40 bg-[#101f35] px-6 py-3 text-sm font-medium text-blue-300 shadow-xl shadow-blue-500/10"
            >
              IT Infrastructure
            </motion.div>
          </motion.div>

          {/* ================= FLOATING NETWORK NODES ================= */}

          {networkNodes.map((node, index) => {
            const Icon = node.icon;

            return (
              <motion.div
                key={node.label}
                animate={{
                  y: [0, -7, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 3 + index * 0.5,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="absolute z-20 hidden sm:block"
                style={{
                  left: node.x,
                  top: node.y,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="flex items-center gap-2 rounded-xl border border-blue-400/20 bg-[#101f35]/95 px-3 py-2 shadow-lg shadow-blue-950/30 backdrop-blur-md">
                  <Icon size={15} className="text-cyan-400" />

                  <span className="text-[10px] font-semibold text-gray-200">
                    {node.label}
                  </span>

                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                </div>
              </motion.div>
            );
          })}

          {/* ================= LINUX TERMINAL ================= */}

          <motion.div
            initial={{ opacity: 0, x: -25, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="absolute -bottom-3 left-0 z-30 w-[210px] overflow-hidden rounded-xl border border-cyan-400/20 bg-[#0b1728]/95 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:-left-5 sm:w-[245px]"
          >
            {/* Terminal header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Terminal size={13} className="text-green-400" />

                <span className="text-[10px] font-semibold text-gray-300">
                  Linux Terminal
                </span>
              </div>

              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                <span className="h-2 w-2 rounded-full bg-green-400/80" />
              </div>
            </div>

            {/* Terminal content */}
            <div className="min-h-[100px] p-3 font-mono">
              <p className="text-[10px] text-green-400">
                root@server:~#
              </p>

              <div className="mt-2 flex items-center gap-1 text-[9px] text-cyan-300 sm:text-[10px]">
                <span className="text-green-400">$</span>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={terminalIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {currentCommand.command}
                  </motion.span>
                </AnimatePresence>

                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                  }}
                  className="h-3 w-1 bg-cyan-400"
                />
              </div>

              <AnimatePresence>
                {showOutput && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-2 text-[9px] text-green-400"
                  >
                    ✓ {currentCommand.output}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ================= MONITORING DASHBOARD ================= */}

          <motion.div
            initial={{ opacity: 0, x: 25, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="absolute -bottom-3 right-0 z-30 w-[195px] rounded-xl border border-blue-400/20 bg-[#101f35]/95 p-3 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:-right-5 sm:w-[220px]"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-blue-400" />

                <span className="text-[10px] font-semibold text-gray-200">
                  System Monitor
                </span>
              </div>

              <span className="flex items-center gap-1 text-[8px] text-green-400">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                DEMO
              </span>
            </div>

            <div className="space-y-3">
              {monitoringData.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.label}>
                    <div className="mb-1 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Icon size={11} className="text-gray-400" />

                        <span className="text-[9px] text-gray-400">
                          {item.label}
                        </span>
                      </div>

                      <span className="text-[9px] font-semibold text-cyan-300">
                        {item.value}
                      </span>
                    </div>

                    <div className="h-1 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: item.width }}
                        transition={{
                          duration: 1.5,
                          delay: 1.5 + index * 0.2,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2">
              <CheckCircle2 size={11} className="text-green-400" />

              <span className="text-[8px] text-gray-400">
                Illustrative monitoring display
              </span>
            </div>
          </motion.div>

          {/* ================= VOIP BADGE ================= */}

          <motion.div
            animate={{
              y: [0, -7, 0],
              rotate: [0, 2, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-1 top-8 z-30 hidden items-center gap-2 rounded-xl border border-green-400/20 bg-[#101f35]/95 px-3 py-2.5 shadow-lg shadow-green-950/20 backdrop-blur-md sm:flex lg:-right-8"
          >
            <Phone size={15} className="text-green-400" />

            <div>
              <p className="text-[10px] font-semibold text-gray-200">
                Asterisk PBX
              </p>

              <p className="mt-0.5 text-[8px] text-green-400">
                VoIP Technology
              </p>
            </div>
          </motion.div>

          {/* ================= DECORATIVE DATA DOT ================= */}

          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute right-2 top-20 h-5 w-5 rounded-full border-4 border-[#07111f] bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.9)]"
          />

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
