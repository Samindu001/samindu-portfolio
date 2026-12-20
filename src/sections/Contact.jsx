
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
  Globe,
} from "lucide-react";

const email = "saminduchinthana933@gmail.com";

const contactItems = [
  {
    icon: Mail,
    label: "Email Address",
    value: email,
    href: `mailto:${email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kiriella, Sri Lanka",
    href: null,
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Globe,
    url: "https://linkedin.com/in/samindu-chinthana",
    description: "Professional networking",
  },
  {
    name: "GitHub",
    icon: Globe,
    url: "https://github.com/Samindu001",
    description: "Explore my projects",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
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

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#0a1728] px-6 py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Have an opportunity or want to discuss IT infrastructure,
            technical support and system administration?
            Feel free to connect with me.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <div>
              <h3 className="text-2xl font-bold text-white">
                Contact Information
              </h3>

              <p className="mt-3 max-w-md leading-7 text-gray-400">
                I am open to professional networking,
                IT opportunities and technical discussions.
              </p>
            </div>

            {/* Contact Cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {contactItems.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      className="shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white"
                    >
                      <Icon size={24} />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-1 break-all font-medium text-white transition-colors group-hover:text-blue-300">
                        {item.value}
                      </p>
                    </div>

                    {item.href && (
                      <ArrowUpRight
                        size={20}
                        className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                      />
                    )}
                  </>
                );

                return item.href ? (
                  <motion.a
                    key={item.label}
                    variants={itemVariants}
                    href={item.href}
                    whileHover={{ y: -4 }}
                    className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-[#101f35]/90 p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#132640]"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.label}
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101f35]/90 p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#132640]"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Social Links */}
            <div className="pt-3">
              <p className="mb-4 text-sm font-semibold tracking-wider text-gray-400">
                CONNECT WITH ME
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -5 }}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-[#101f35] p-4 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#132640]"
                    >
                      <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400 transition-all group-hover:bg-blue-600 group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-white">
                          {social.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {social.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                      />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col justify-center overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-[#101f35] to-[#0b192b] p-8 shadow-xl shadow-blue-950/10 md:p-12"
          >
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px] transition-all duration-700 group-hover:bg-blue-500/20" />

            <div className="relative">
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15 text-blue-400"
              >
                <Send size={30} />
              </motion.div>

              <p className="text-xs font-semibold tracking-[0.25em] text-blue-400">
                LET'S START A CONVERSATION
              </p>

              <h3 className="mt-5 text-3xl font-bold leading-tight text-white md:text-4xl">
                Let's Connect!
                <br />
                <span className="text-blue-400">
                  I'm Just an Email Away.
                </span>
              </h3>

              <p className="mt-6 max-w-md leading-8 text-gray-400">
                Interested in connecting or discussing an
                IT opportunity? Send me an email.
                I'd be happy to hear from you.
              </p>

              <motion.a
                href={`mailto:${email}?subject=Professional%20Inquiry`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-9 flex w-fit items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/30 transition-all hover:shadow-blue-500/20"
              >
                <Mail size={19} />
                Send an Email
                <ArrowUpRight size={19} />
              </motion.a>

              <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                  <MessageCircle size={19} className="text-green-400" />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    Open to opportunities
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Professional networking & collaboration
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
