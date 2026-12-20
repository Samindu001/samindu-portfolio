
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    company: "iPhonik (Pvt) Ltd.",
    role: "Technical Support Engineer",
    duration: "2024 – Present",
    current: true,
    description:
      "Providing technical support for Linux-based server environments, PABX/IPBX platforms and VoIP services.",
    responsibilities: [
      "Research, diagnose and troubleshoot system issues.",
      "Install, configure and support computer hardware, software and business applications.",
      "Configure, maintain and support PABX/IPBX systems.",
      "Perform routine Linux-based server maintenance.",
      "Assist with VoIP configurations, call routing and SIP trunk troubleshooting.",
    ],
  },
  {
    company: "I Net Solution (Pvt) Ltd.",
    role: "Contact Centre Supervisor / Contact Centre Executive",
    duration: "2022 – 2024",
    current: false,
    description:
      "Worked as a Contact Centre Executive and subsequently undertook Contact Centre Supervisor responsibilities.",
    responsibilities: [
      "Provided product and service information to customers.",
      "Monitored employee attendance.",
      "Supported compliance with operational procedures.",
      "Prepared monthly and annual performance reports.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0a1728] px-6 py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY CAREER JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            My professional journey and experience across
            technical support and customer operations.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-3 space-y-12 border-l-2 border-blue-500/20 pl-8 md:ml-8 md:pl-12">

          {/* Animated Timeline Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute left-[-2px] top-0 w-[2px] origin-top bg-gradient-to-b from-blue-400 via-cyan-400 to-blue-500"
          />

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{
                opacity: 0,
                x: 45,
                scale: 0.96,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              className="group relative"
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2 + 0.2,
                  type: "spring",
                }}
                className="absolute -left-[43px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-4 border-[#0a1728] bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] md:-left-[59px]"
              >
                <span className="h-2 w-2 rounded-full bg-white" />
              </motion.div>

              {/* Experience Card */}
              <motion.div
                whileHover={{
                  y: -7,
                  transition: { duration: 0.25 },
                }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101f35] p-6 shadow-lg shadow-black/10 transition-colors duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/30 md:p-8"
              >
                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/15" />

                <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-start">

                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.15 }}
                        className="text-blue-400"
                      >
                        <BriefcaseBusiness size={23} />
                      </motion.div>

                      {experience.current && (
                        <motion.span
                          animate={{
                            boxShadow: [
                              "0 0 0px rgba(34,197,94,0)",
                              "0 0 12px rgba(34,197,94,0.2)",
                              "0 0 0px rgba(34,197,94,0)",
                            ],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                          }}
                          className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400"
                        >
                          <span className="h-2 w-2 rounded-full bg-green-400" />
                          Current Position
                        </motion.span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white md:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 font-medium text-blue-400">
                      {experience.company}
                    </p>
                  </div>

                  <div className="flex w-fit items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-4 py-2 text-sm text-gray-400">
                    <CalendarDays size={17} className="text-blue-400" />
                    {experience.duration}
                  </div>
                </div>

                {/* Description */}
                <p className="relative mt-6 leading-7 text-gray-400">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div className="relative mt-6 space-y-3">
                  {experience.responsibilities.map((item, itemIndex) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.15 + itemIndex * 0.08,
                      }}
                      className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-1 shrink-0 text-blue-400"
                      />

                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
