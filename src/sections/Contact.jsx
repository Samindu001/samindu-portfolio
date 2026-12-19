
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#0a1728] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-blue-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Work <span className="text-blue-500">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Have an opportunity or want to discuss IT infrastructure,
            technical support and system administration?
            Feel free to connect with me.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="leading-7 text-gray-400">
              I am open to professional networking,
              IT opportunities and technical discussions.
            </p>

            {/* Email */}
            <a
              href="mailto:saminduchinthana933@gmail.com"
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#101f35] p-5 transition hover:border-blue-500/50"
            >
              <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                <Mail size={24} />
              </div>

              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="mt-1 break-all font-medium text-white">
                  saminduchinthana933@gmail.com
                </p>
              </div>

              <ArrowUpRight className="ml-auto text-gray-500" />
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#101f35] p-5">
              <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                <MapPin size={24} />
              </div>

              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="mt-1 font-medium text-white">
                  Kiriella, Sri Lanka
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-3">
              <a
                href="https://linkedin.com/in/samindu-chinthana"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-[#101f35] px-5 py-4 font-semibold text-blue-400 transition hover:bg-blue-600 hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-[#101f35] px-5 py-4 font-semibold text-blue-400 transition hover:bg-blue-600 hover:text-white"
              >
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-[#101f35] p-8 md:p-10"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
              <Send size={30} />
            </div>

            <h3 className="text-3xl font-bold">
              Let's Connect!
            </h3>

            <p className="mt-5 leading-8 text-gray-400">
              Interested in connecting or discussing an
              IT opportunity? Send me an email.
              I'd be happy to hear from you.
            </p>

            <a
              href="mailto:saminduchinthana933@gmail.com?subject=Professional%20Inquiry"
              className="mt-8 flex w-fit items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
            >
              Send an Email
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
