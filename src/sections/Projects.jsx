
import { motion } from "framer-motion";
import {
  Server,
  Phone,
  Activity,
  Network,
  Terminal,
  ShieldCheck,
  Globe,
  Wrench,
  MonitorCog,
  FlaskConical,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
} from "lucide-react";

const productionSystems = [
  {
    icon: Server,
    title: "Linux Server Administration",
    description:
      "Supporting live Linux server environments, including server installation, configuration, maintenance and troubleshooting.",
    tags: ["Linux", "Debian", "SSH"],
  },
  {
    icon: Phone,
    title: "FreePBX & Asterisk",
    description:
      "Configuring, maintaining and troubleshooting customer PABX/IPBX systems and related VoIP services.",
    tags: ["FreePBX", "Asterisk", "PBX"],
  },
  {
    icon: Network,
    title: "VoIP & SIP Trunk Support",
    description:
      "Supporting SIP trunk configurations, call routing and VoIP connectivity troubleshooting.",
    tags: ["SIP", "VoIP", "Call Routing"],
  },
  {
    icon: Globe,
    title: "Apache Web Server Support",
    description:
      "Supporting Apache web server environments and resolving related service issues.",
    tags: ["Apache", "Web Services"],
  },
  {
    icon: Activity,
    title: "Infrastructure Monitoring",
    description:
      "Working with monitoring environments to observe service availability and investigate infrastructure issues.",
    tags: ["Zabbix", "Monitoring"],
  },
  {
    icon: ShieldCheck,
    title: "VPN & Network Support",
    description:
      "Assisting with VPN connectivity, network troubleshooting and customer technical support.",
    tags: ["VPN", "TCP/IP", "Networking"],
  },
];

const personalLabs = [
  {
    icon: Terminal,
    title: "Debian Linux Administration",
    description:
      "Practising Linux service management, SSH, system administration and server troubleshooting.",
    tags: ["Debian", "Linux", "SSH"],
  },
  {
    icon: Phone,
    title: "Asterisk & FreePBX Lab",
    description:
      "Hands-on practice with PBX installation, extensions, dial plans, SIP configuration and call routing.",
    tags: ["Asterisk", "FreePBX", "SIP"],
  },
  {
    icon: Activity,
    title: "Zabbix Monitoring Lab",
    description:
      "Practising Zabbix installation, configuration and Linux server monitoring.",
    tags: ["Zabbix", "MariaDB", "Debian"],
  },
  {
    icon: MonitorCog,
    title: "Apache Server Configuration",
    description:
      "Practising Apache configuration, virtual hosts and custom port configuration.",
    tags: ["Apache", "Debian", "Linux"],
  },
];

const responsibilities = [
  "Server troubleshooting",
  "PBX configuration & maintenance",
  "SIP trunk troubleshooting",
  "Service monitoring",
  "Customer technical support",
  "Server installation & configuration",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const ProjectCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -7,
        transition: { duration: 0.25 },
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101f35]/90 p-7 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#132640]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-[70px] transition-all duration-500 group-hover:bg-blue-500/15" />

      <div className="relative">
        {/* Icon */}
        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.08,
          }}
          transition={{ duration: 0.25 }}
          className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white"
        >
          <Icon size={27} />
        </motion.div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
          {item.title}
        </h3>

        {/* Description */}
        <p className="mt-4 min-h-20 text-sm leading-7 text-gray-400">
          {item.description}
        </p>

        {/* Technology tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs font-medium text-blue-300 transition-all duration-300 group-hover:border-blue-400/30"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom arrow */}
        <div className="mt-6 flex justify-end">
          <ArrowUpRight
            size={20}
            className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
          />
        </div>
      </div>

      {/* Bottom border animation */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#07111f] px-6 py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY TECHNICAL JOURNEY
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Projects &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Real-world infrastructure support experience
            combined with personal technical labs and
            continuous hands-on learning.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </motion.div>

        {/* Professional Experience */}
        <div className="mb-28">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-green-400">
                  <Server size={25} />
                </div>

                <span className="text-xs font-semibold tracking-[0.2em] text-green-400">
                  PROFESSIONAL EXPERIENCE
                </span>
              </div>

              <h3 className="text-3xl font-bold text-white md:text-4xl">
                Production Infrastructure
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                Supporting live customer environments,
                business systems and IT infrastructure.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>

              <span className="text-xs font-medium text-green-400">
                Real-world Environment
              </span>
            </div>
          </motion.div>

          {/* Production Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {productionSystems.map((item) => (
              <ProjectCard
                key={item.title}
                item={item}
              />
            ))}
          </motion.div>

          {/* Key Responsibilities */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#101f35]/80 p-7 md:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/10 blur-[90px]" />

            <div className="relative">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
                  <Wrench size={21} />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-white">
                    Key Responsibilities
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    Areas of technical involvement
                  </p>
                </div>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {responsibilities.map((task) => (
                  <motion.div
                    key={task}
                    variants={cardVariants}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-blue-500/20 hover:bg-blue-500/5"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-blue-400"
                    />

                    <span className="text-sm text-gray-300">
                      {task}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Personal Technical Labs */}
        <div>

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-3 text-purple-400">
                <FlaskConical size={25} />
              </div>

              <span className="text-xs font-semibold tracking-[0.2em] text-purple-400">
                PERSONAL DEVELOPMENT
              </span>
            </div>

            <h3 className="text-3xl font-bold text-white md:text-4xl">
              Technical Labs & Practice
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Personal learning environments used to develop
              practical skills in Linux administration,
              VoIP and infrastructure management.
            </p>
          </motion.div>

          {/* Personal Lab Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {personalLabs.map((item) => (
              <ProjectCard
                key={item.title}
                item={item}
              />
            ))}
          </motion.div>

          {/* Featured Project: LinuxVault */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="group relative mt-10 overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#10243d] via-[#101f35] to-[#111b32] p-7 md:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px] transition-all duration-500 group-hover:bg-cyan-400/15" />

            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <Terminal size={27} />
                  </div>
                  <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs font-semibold text-green-300">
                    PERSONAL PROJECT · LIVE
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  LinuxVault – Linux Command Learning Platform
                </h3>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-300">
                  Built an interactive Linux learning platform featuring 120+ commands, searchable references, practical examples, command favourites, recently viewed history, interactive quizzes and learning progress tracking.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["React", "Vite", "JavaScript", "Tailwind CSS", "Framer Motion", "GitHub Pages"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs font-medium text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:min-w-44">
                <a
                  href="https://samindu001.github.io/linux-vault/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <ExternalLink size={17} />
                  Live Demo
                </a>
                <a
                  href="https://github.com/Samindu001/linux-vault"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-gray-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Code2 size={17} />
                  View Source
                </a>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
          </motion.div>
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 border-t border-white/10 pt-10 text-center"
        >
          <p className="text-sm leading-7 text-gray-500">
            Building practical knowledge through real-world
            infrastructure support and continuous technical learning.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
