
import { motion } from "framer-motion";
import {
  Terminal,
  Phone,
  Network,
  Server,
  Activity,
  Monitor,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    title: "Linux & Server Support",
    icon: Terminal,
    description:
      "Linux server maintenance, SSH and service troubleshooting.",
    skills: [
      "Linux Administration",
      "Debian",
      "SSH",
      "Service Management",
    ],
  },
  {
    title: "VoIP & Telephony",
    icon: Phone,
    description:
      "Supporting PBX systems and VoIP communication platforms.",
    skills: [
      "Asterisk",
      "FreePBX",
      "PABX / IPBX",
      "SIP Trunking",
      "Call Routing",
    ],
  },
  {
    title: "Networking",
    icon: Network,
    description:
      "Network connectivity and technical issue diagnosis.",
    skills: [
      "TCP/IP",
      "VPN Support",
      "Network Troubleshooting",
    ],
  },
  {
    title: "Systems & Applications",
    icon: Monitor,
    description:
      "Hardware, software and business application support.",
    skills: [
      "Hardware Support",
      "Software Installation",
      "Configuration",
    ],
  },
  {
    title: "Monitoring & Databases",
    icon: Activity,
    description:
      "Monitoring server environments and database fundamentals.",
    skills: [
      "Zabbix",
      "MariaDB",
      "Monitoring",
    ],
  },
  {
    title: "Web Server Support",
    icon: Server,
    description:
      "Basic web server installation and support.",
    skills: [
      "Apache Web Server",
      "Linux Services",
    ],
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#07111f] px-6 py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Technologies and tools I work with across IT support,
            Linux administration and infrastructure.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </motion.div>

        {/* Skills Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.12 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101f35]/90 p-7 shadow-lg shadow-black/10 transition-colors duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/40"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/20" />

                {/* Icon */}
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:border-blue-400 group-hover:bg-blue-600 group-hover:text-white"
                >
                  <Icon size={28} strokeWidth={1.8} />
                </motion.div>

                {/* Title */}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-white">
                    {group.title}
                  </h3>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-gray-600 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                </div>

                {/* Description */}
                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                {/* Skill Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.06,
                      }}
                      whileHover={{
                        scale: 1.06,
                      }}
                      className="cursor-default rounded-md border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs font-medium text-blue-300 transition-colors duration-300 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
