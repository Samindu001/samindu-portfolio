
import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Server,
  ArrowUpRight,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: BriefcaseBusiness,
      title: "Professional Experience",
      description: "Technical Support Engineer at iPhonik (Pvt) Ltd.",
    },
    {
      icon: Server,
      title: "IT Infrastructure",
      description: "Linux Servers, PABX/IPBX, VoIP and System Support.",
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Sc. (Hons) in Software Engineering – Undergraduate.",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-[#0a1728] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="text-blue-500">Me</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        <div className="grid items-start gap-14 md:grid-cols-2">

          {/* About Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <UserRound className="text-blue-400" size={25} />
              <h3 className="text-2xl font-bold">
                Who I Am
              </h3>
            </div>

            <p className="text-base leading-8 text-gray-400">
              I am a Technical Support Engineer with hands-on
              experience supporting Linux-based server
              environments, PABX/IPBX platforms and VoIP services.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              My professional experience includes diagnosing
              technical issues, supporting SIP trunk and
              call-routing configurations, maintaining Linux
              servers and assisting customers with technical
              solutions.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              I am currently pursuing a B.Sc. (Hons) in Software
              Engineering while developing my knowledge in
              enterprise networking, system administration
              and cloud infrastructure.
            </p>

            <div className="mt-9 flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
              <div className="rounded-lg bg-blue-500/10 p-3">
                <GraduationCap className="text-blue-400" size={25} />
              </div>

              <div>
                <p className="font-semibold text-white">
                  Continuous Learning
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Growing in IT infrastructure and system administration.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="space-y-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group flex gap-5 rounded-xl border border-white/10 bg-[#101f35] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
                >
                  <div className="h-fit rounded-xl bg-blue-500/10 p-4 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-gray-600 transition group-hover:text-blue-400"
                  />
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
