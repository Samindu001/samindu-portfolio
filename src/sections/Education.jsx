
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  CalendarDays,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const education = [
  {
    institution: "ICBT Campus",
    qualification: "B.Sc. (Hons) in Software Engineering",
    duration: "2023 – Present",
    status: "Undergraduate",
    icon: GraduationCap,
  },
  {
    institution: "ESOFT Metro Campus, Kalutara",
    qualification: "Diploma in English & Diploma in ICT",
    duration: "2022 – 2023",
    status: "Completed",
    icon: BookOpen,
  },
  {
    institution: "G.C.E. Advanced Level",
    qualification: "Mathematics Stream",
    duration: "2021 (Exam held 2022)",
    status: "Completed",
    icon: GraduationCap,
  },
  {
    qualification: "G.C.E. Ordinary Level",
    duration: "2017",
    status: "Completed",
    icon: BookOpen,
  },
];

const certifications = [
  {
    name: "Huawei Cloud Developer Certification",
    issuer: "Huawei",
    code: "HCCDA Tech Essentials",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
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
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#07111f] px-6 py-28"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY QUALIFICATIONS
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Education &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-2">

          {/* Education Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8 flex items-center gap-3"
            >
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                <GraduationCap size={25} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  Education
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Academic background
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-5"
            >
              {education.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.qualification}
                    variants={cardVariants}
                    whileHover={{
                      y: -5,
                      transition: { duration: 0.25 },
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101f35]/80 p-6 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#132640]"
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-500/0 blur-3xl transition-all duration-500 group-hover:bg-blue-500/10" />

                    <div className="relative flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.08 }}
                        className="shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400"
                      >
                        <Icon size={25} />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h4 className="font-bold leading-relaxed text-white transition-colors group-hover:text-blue-300">
                            {item.qualification}
                          </h4>

                          <span
                            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium ${
                              item.status === "Undergraduate"
                                ? "border-blue-400/20 bg-blue-500/10 text-blue-400"
                                : "border-emerald-400/20 bg-emerald-500/10 text-emerald-400"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>

                        {item.institution && (
                          <p className="mt-2 text-sm text-gray-400">
                            {item.institution}
                          </p>
                        )}

                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                          <CalendarDays size={15} className="text-blue-400" />
                          {item.duration}
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Certifications Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8 flex items-center gap-3"
            >
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                <Award size={25} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  Certifications
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Professional achievements
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-5"
            >
              {certifications.map((certificate) => (
                <motion.div
                  key={certificate.code}
                  variants={cardVariants}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.25 },
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-[#101f35] to-[#0b192b] p-7 shadow-lg shadow-blue-950/10 transition-all duration-300 hover:border-blue-400/40 hover:shadow-blue-500/10"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-[70px] transition-all duration-500 group-hover:bg-blue-500/20" />

                  <div className="relative">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.08 }}
                      className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15 text-blue-400"
                    >
                      <ShieldCheck size={32} />
                    </motion.div>

                    <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                      PROFESSIONAL CERTIFICATION
                    </p>

                    <h4 className="mt-4 text-xl font-bold leading-relaxed text-white transition-colors group-hover:text-blue-300">
                      {certificate.name}
                    </h4>

                    <p className="mt-3 text-sm text-gray-400">
                      Issued by{" "}
                      <span className="font-medium text-gray-200">
                        {certificate.issuer}
                      </span>
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                        {certificate.code}
                      </span>

                      <ArrowUpRight
                        size={21}
                        className="text-blue-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 rounded-xl border border-white/5 bg-white/[0.03] p-5"
            >
              <p className="text-sm leading-7 text-gray-400">
                Continuously developing technical knowledge and practical
                skills through academic studies and hands-on learning.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
