
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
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
      className="bg-[#0a1728] px-6 py-28"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY CAREER JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Professional <span className="text-blue-500">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            My professional journey and experience across
            technical support and customer operations.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-3 space-y-12 border-l-2 border-blue-500/30 pl-8 md:ml-8 md:pl-12">

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[43px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-4 border-[#0a1728] bg-blue-500 md:-left-[59px]">
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>

              {/* Experience Card */}
              <div className="rounded-2xl border border-white/10 bg-[#101f35] p-6 transition duration-300 hover:border-blue-500/40 md:p-8">

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">

                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <BriefcaseBusiness
                        size={22}
                        className="text-blue-400"
                      />

                      {experience.current && (
                        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                          Current Position
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white md:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 font-medium text-blue-400">
                      {experience.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CalendarDays size={17} />
                    {experience.duration}
                  </div>

                </div>

                <p className="mt-6 leading-7 text-gray-400">
                  {experience.description}
                </p>

                <div className="mt-6 space-y-3">
                  {experience.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-1 shrink-0 text-blue-400"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;
