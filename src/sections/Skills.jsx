
import { motion } from "framer-motion";
import {
  Terminal,
  Phone,
  Network,
  Server,
  Activity,
  Database,
  ShieldCheck,
  Monitor,
} from "lucide-react";

const skillGroups = [
  {
    title: "Linux & Server Support",
    icon: Terminal,
    description: "Linux server maintenance, SSH and service troubleshooting.",
    skills: ["Linux Administration", "Debian", "SSH", "Service Management"],
  },
  {
    title: "VoIP & Telephony",
    icon: Phone,
    description: "Supporting PBX systems and VoIP communication platforms.",
    skills: ["Asterisk", "FreePBX", "PABX / IPBX", "SIP Trunking", "Call Routing"],
  },
  {
    title: "Networking",
    icon: Network,
    description: "Network connectivity and technical issue diagnosis.",
    skills: ["TCP/IP", "VPN Support", "Network Troubleshooting"],
  },
  {
    title: "Systems & Applications",
    icon: Monitor,
    description: "Hardware, software and business application support.",
    skills: ["Hardware Support", "Software Installation", "Configuration"],
  },
  {
    title: "Monitoring & Databases",
    icon: Activity,
    description: "Monitoring server environments and database fundamentals.",
    skills: ["Zabbix", "MariaDB", "Monitoring"],
  },
  {
    title: "Web Server Support",
    icon: Server,
    description: "Basic web server installation and support.",
    skills: ["Apache Web Server", "Linux Services"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-[#07111f] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical <span className="text-blue-500">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Technologies and tools I work with across IT support,
            Linux administration and infrastructure.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-[#101f35] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/30"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {group.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs font-medium text-blue-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;