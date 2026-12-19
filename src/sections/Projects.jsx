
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

const ProjectCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group rounded-2xl border border-white/10 bg-[#101f35] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={28} />
      </div>

      <h3 className="text-xl font-bold text-white">
        {item.title}
      </h3>

      <p className="mt-4 min-h-20 text-sm leading-7 text-gray-400">
        {item.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs text-blue-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-[#07111f] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Main Heading */}
        <div className="mb-20 text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY TECHNICAL JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Projects & <span className="text-blue-500">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Real-world infrastructure support experience
            combined with personal technical labs and
            continuous hands-on learning.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </div>

        {/* Production Experience */}
        <div className="mb-24">

          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-lg bg-green-500/10 p-3 text-green-400">
                  <Server size={25} />
                </div>

                <span className="text-xs font-semibold tracking-widest text-green-400">
                  PROFESSIONAL EXPERIENCE
                </span>
              </div>

              <h3 className="text-3xl font-bold text-white">
                Production Infrastructure
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                Supporting live customer environments,
                business systems and IT infrastructure.
              </p>
            </div>

            <span className="w-fit rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-xs font-medium text-green-400">
              Real-world Environment
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productionSystems.map((item, index) => (
              <ProjectCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>

          {/* Responsibilities */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#101f35] p-7">
            <h4 className="mb-6 text-lg font-bold text-white">
              Key Responsibilities
            </h4>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Server troubleshooting",
                "PBX configuration & maintenance",
                "SIP trunk troubleshooting",
                "Service monitoring",
                "Customer technical support",
                "Server installation & configuration",
              ].map((task) => (
                <div key={task} className="flex items-center gap-3 text-sm text-gray-300">
                  <Wrench size={16} className="shrink-0 text-blue-400" />
                  {task}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Personal Labs */}
        <div>

          <div className="mb-10">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/10 p-3 text-purple-400">
                <FlaskConical size={25} />
              </div>

              <span className="text-xs font-semibold tracking-widest text-purple-400">
                PERSONAL DEVELOPMENT
              </span>
            </div>

            <h3 className="text-3xl font-bold text-white">
              Technical Labs & Practice
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Personal learning environments used to develop
              practical skills in Linux administration,
              VoIP and infrastructure management.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {personalLabs.map((item, index) => (
              <ProjectCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
