
import { useEffect, useState } from "react";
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
  ShieldCheck,
  Terminal,
  Monitor,
  Cpu,
  HardDrive,
  Router,
  CheckCircle2,
  Wifi,
} from "lucide-react";

import profile from "../assets/profile.webp";

const terminalCommands = [
  {
    command: "systemctl status asterisk",
    output: "✓ Asterisk service running",
  },
  {
    command: "systemctl status ssh",
    output: "✓ SSH service active",
  },
  {
    command: "uptime",
    output: "✓ System running normally",
  },
  {
    command: "df -h",
    output: "✓ Disk usage checked",
  },
];

const infrastructureNodes = [
  {
    name: "Server",
    icon: Server,
    position: "top-[-45px] left-[48%]",
  },
  {
    name: "Firewall",
    icon: ShieldCheck,
    position: "left-[-35px] top-[42%]",
  },
  {
    name: "Router",
    icon: Router,
    position: "right-[-35px] top-[42%]",
  },
  {
    name: "Clients",
    icon: Monitor,
    position: "bottom-[-30px] right-[20%]",
  },
];

function StatusBadge({ icon: Icon, label, className = "" }) {
  return (
    <div
      className={`absolute z-20 flex items-center gap-2 rounded-xl border border-blue-400/20 bg-slate-900/90 px-3 py-2 text-xs text-slate-200 shadow-lg shadow-blue-500/10 backdrop-blur-md ${className}`}
    >
      <Icon size={15} className="text-cyan-400" />
      <span>{label}</span>
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
    </div>
  );
}

function LinuxTerminal() {
  const [commandIndex, setCommandIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCommandIndex((previous) => (previous + 1) % terminalCommands.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const currentCommand = terminalCommands[commandIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="absolute bottom-[-55px] left-[-75px] z-30 hidden w-[230px] overflow-hidden rounded-xl border border-cyan-500/30 bg-[#071525] shadow-xl shadow-cyan-500/10 md:block"
    >
      <div className="flex items-center justify-between border-b border-slate-700 bg-slate-800/80 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
          <Terminal size={14} className="text-emerald-400" />
          Linux Terminal
        </div>

        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-yellow-400" />
          <span className="h-2 w-2 rounded-full bg-green-400" />
        </div>
      </div>

      <div className="space-y-2 p-3 font-mono text-[10px]">
        <p className="text-emerald-400">root@server:~#</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={commandIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-2"
          >
            <p className="text-cyan-300">
              $ {currentCommand.command}
              <span className="animate-pulse"> ▌</span>
            </p>

            <p className="text-emerald-400">
              {currentCommand.output}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function SystemMonitor() {
  const metrics = [
    { name: "CPU", value: "42%", width: "42%", icon: Cpu },
    { name: "RAM", value: "68%", width: "68%", icon: Activity },
    { name: "Disk", value: "35%", width: "35%", icon: HardDrive },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="absolute bottom-[-55px] right-[-65px] z-30 hidden w-[200px] rounded-xl border border-blue-400/20 bg-slate-900/95 p-3 shadow-xl shadow-blue-500/10 md:block"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Activity size={14} className="text-cyan-400" />
          System Monitor
        </div>

        <span className="text-[9px] font-semibold text-emerald-400">
          ● DEMO
        </span>
      </div>

      <div className="space-y-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.name}>
              <div className="mb-1 flex items-center justify-between text-[10px] text-slate-300">
                <span className="flex items-center gap-2">
                  <Icon size={12} />
                  {metric.name}
                </span>
                <span className="font-semibold text-cyan-300">
                  {metric.value}
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-slate-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: metric.width }}
                  transition={{ duration: 1.5, delay: 1.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-slate-700 pt-2 text-[9px] text-slate-400">
        <CheckCircle2 size={11} className="text-emerald-400" />
        Illustrative monitoring display
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07111f] px-5 pb-20 pt-28 text-white sm:px-8 lg:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-blue-500" />
            <span className="text-sm font-bold tracking-[0.3em] text-blue-400">
              HELLO, I'M
            </span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Samindu
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Chinthana.
            </span>
          </h1>

          <h2 className="mt-6 flex flex-wrap items-center gap-3 text-2xl font-bold text-slate-200 sm:text-3xl">
            IT Support Engineer
            <Sparkles size={21} className="text-cyan-400" />
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            Technical Support Engineer with hands-on experience supporting
            Linux-based server environments, PABX/IPBX platforms and VoIP
            services. Passionate about system administration and IT
            infrastructure.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={17} className="text-blue-400" />
            Kiriella, Sri Lanka
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore My Work
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-slate-600 px-6 py-4 font-semibold text-white transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/10"
            >
              Contact Me
            </a>

            <a
              href={`${import.meta.env.BASE_URL}Samindu-Chinthana-CV.pdf`}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-blue-500/50 bg-blue-500/10 px-6 py-4 font-semibold text-blue-300 transition hover:-translate-y-1 hover:bg-blue-500/20"
            >
              Download CV
              <Download size={17} />
            </a>
          </div>

          <p className="mt-7 text-xs font-medium tracking-[0.12em] text-slate-500">
            LINUX • IT INFRASTRUCTURE • VOIP • SYSTEM SUPPORT
          </p>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center"
        >
          {/* Outer glow */}
          <div className="absolute inset-10 rounded-full bg-blue-500/10 blur-3xl" />

          {/* Rotating rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[5%] rounded-full border border-dashed border-cyan-500/30"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[9%] rounded-full border border-blue-400/20"
          />

          {/* Profile image frame */}
          <div className="relative z-10 h-[68%] w-[68%] overflow-hidden rounded-full border-2 border-blue-400/70 bg-gradient-to-br from-slate-700 to-slate-950 shadow-[0_0_55px_rgba(37,99,235,0.25)]">
            <img
              src={profile}
              alt="Samindu Chinthana - IT Support Engineer"
              className="h-full w-full object-cover object-top"
              loading="eager"
            />

            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-cyan-300/20" />
          </div>

          {/* Infrastructure badges */}
          {infrastructureNodes.map((node, index) => {
            const Icon = node.icon;

            return (
              <motion.div
                key={node.name}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.15 }}
                className={node.position}
              >
                <StatusBadge icon={Icon} label={node.name} />
              </motion.div>
            );
          })}

          {/* Asterisk badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute right-[-20px] top-[-65px] z-20 rounded-xl border border-emerald-400/30 bg-slate-900/90 px-4 py-3 shadow-lg shadow-emerald-500/10"
          >
            <div className="flex items-center gap-2">
              <Phone size={19} className="text-emerald-400" />
              <div>
                <p className="text-xs font-bold text-white">Asterisk PBX</p>
                <p className="mt-0.5 text-[9px] text-emerald-400">
                  VoIP Technology
                </p>
              </div>
            </div>
          </motion.div>

          {/* Infrastructure label */}
          <div className="absolute bottom-[13%] z-20 rounded-full border border-blue-500/50 bg-slate-900 px-6 py-3 text-sm font-semibold text-blue-200 shadow-lg shadow-blue-500/20">
            IT Infrastructure
          </div>

          <LinuxTerminal />
          <SystemMonitor />
        </motion.div>
      </div>

      {/* Decorative particles */}
      <div className="pointer-events-none absolute bottom-10 left-10 h-1 w-1 rounded-full bg-cyan-400 shadow-[0_0_12px_4px_rgba(34,211,238,0.3)]" />
      <div className="pointer-events-none absolute bottom-20 left-1/4 h-1 w-1 rounded-full bg-cyan-400" />
      <div className="pointer-events-none absolute bottom-14 right-1/4 h-1 w-1 rounded-full bg-blue-400" />
      <div className="pointer-events-none absolute right-10 top-1/3 h-1 w-1 rounded-full bg-cyan-400" />
    </section>
  );
}
