
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  CalendarDays,
  ShieldCheck,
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
    institution: "G.C.E. Ordinary Level",
    qualification: "3 As, 3 Bs, 3 Cs",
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

const Education = () => {
  return (
    <section id="education" className="bg-[#07111f] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY QUALIFICATIONS
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Education & <span className="text-blue-500">Certifications</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Education */}
          <div>
            <h3 className="mb-7 flex items-center gap-3 text-2xl font-bold">
              <GraduationCap className="text-blue-400" />
              Education
            </h3>

            <div className="space-y-5">
              {education.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.institution}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="rounded-xl border border-white/10 bg-[#101f35] p-6 transition hover:border-blue-500/40"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                        <Icon size={25} />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-white">
                            {item.qualification}
                          </h4>

                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                            {item.status}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-gray-400">
                          {item.institution}
                        </p>

                        <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                          <CalendarDays size={14} />
                          {item.duration}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-7 flex items-center gap-3 text-2xl font-bold">
              <Award className="text-blue-400" />
              Certifications
            </h3>

            {certifications.map((certificate) => (
              <motion.div
                key={certificate.code}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-[#101f35] p-7"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <ShieldCheck size={30} />
                </div>

                <p className="text-xs font-semibold tracking-widest text-blue-400">
                  PROFESSIONAL CERTIFICATION
                </p>

                <h4 className="mt-4 text-xl font-bold text-white">
                  {certificate.name}
                </h4>

                <p className="mt-3 text-gray-400">
                  Issued by {certificate.issuer}
                </p>

                <div className="mt-6 inline-block rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                  {certificate.code}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
