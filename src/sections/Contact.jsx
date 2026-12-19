import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
} from "react-icons/fa";

import ContactExperience from "../components/models/contact/ContactExperience";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

const contactLinks = [
  {
    title: "Email",
    description: "Send me an email",
    link: "mailto:23105021.ece@nitmanipur.ac.in",
    icon: FaEnvelope,
  },
  {
    title: "LinkedIn",
    description: "Connect professionally",
    link: "https://www.linkedin.com/in/vandana-sharma-2baba6205/",
    icon: FaLinkedin,
  },
  {
    title: "GitHub",
    description: "Explore my repositories",
    link: "https://github.com/VandanaSh178",
    icon: FaGithub,
  },
];

const Contact = () => {
  const formRef = useRef(null);
  const submittingRef = useRef(false);
  const reduceMotion = useReducedMotion();

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [form, setForm] = useState(initialForm);

  // ====================================================
  // HANDLE INPUT CHANGES
  // ====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    if (status.message) {
      setStatus({
        type: "",
        message: "",
      });
    }
  };

  // ====================================================
  // HANDLE FORM SUBMISSION
  // ====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setStatus({
      type: "",
      message: "",
    });

    // Validate form inputs
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please complete all required fields.",
      });

      return;
    }

    // EmailJS configuration
    const serviceId =
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    // Validate environment variables
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing.");

      setStatus({
        type: "error",
        message:
          "The contact form is temporarily unavailable. Please contact me directly by email.",
      });

      return;
    }

    if (!formRef.current) return;

    submittingRef.current = true;
    setLoading(true);

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        {
          publicKey,
        }
      );

      setForm(initialForm);

      setStatus({
        type: "success",
        message:
          "Thank you for reaching out! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("EmailJS Error:", {
        status: error?.status,
        message: error?.text || error?.message,
      });

      setStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again or contact me directly by email.",
      });
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  // ====================================================
  // ANIMATION VARIANTS
  // ====================================================

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
      },
    },
  };

  const inputClasses = `
    w-full px-4 py-3.5 rounded-xl
    bg-black/30 border border-gray-700
    text-white placeholder:text-gray-500
    focus:border-blue-500
    focus:ring-2 focus:ring-blue-500/20
    focus:outline-none
    transition-all duration-300
    disabled:opacity-60
  `;

  return (
    <section
      id="contact"
      className="relative w-full py-20 md:py-24"
    >
      {/* Decorative Background */}

      <div
        className="absolute top-20 left-0 w-72 h-72
                   rounded-full bg-blue-500/5
                   blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Section Heading */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Let's Connect
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Get in Touch
          </h2>

          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
            Interested in collaborating, discussing a project,
            or exploring software engineering opportunities?
            I'd love to hear from you.
          </p>

          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Availability Badge */}

        <div className="flex justify-center mb-10">
          <div
            className="inline-flex items-center gap-3
                       px-5 py-2.5 rounded-full
                       bg-green-500/10 border border-green-500/20"
          >
            <span
              className="w-2.5 h-2.5 rounded-full
                         bg-green-400 motion-safe:animate-pulse"
              aria-hidden="true"
            />

            <span className="text-sm font-medium text-green-400">
              Open to Internships & Full-Time Opportunities
            </span>
          </div>
        </div>

        {/* Contact Links */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {contactLinks.map((contact) => {
            const Icon = contact.icon;
            const isEmail = contact.link.startsWith("mailto:");

            return (
              <motion.a
                key={contact.title}
                href={contact.link}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group flex items-center gap-4
                           bg-gray-800/40 border border-gray-700
                           rounded-2xl p-5
                           hover:border-blue-500/50
                           transition-colors duration-300"
              >
                <div
                  className="w-12 h-12 shrink-0 rounded-xl
                             bg-blue-500/10 border border-blue-500/20
                             flex items-center justify-center
                             text-blue-400"
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-semibold text-white group-hover:text-blue-300">
                    {contact.title}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {contact.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Main Contact Grid */}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

          {/* Contact Form */}

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="xl:col-span-5"
          >
            <div
              className="h-full bg-gray-800/40
                         border border-gray-700
                         rounded-2xl p-6 md:p-8"
            >
              <h3 className="text-2xl font-bold text-white">
                Send a Message
              </h3>

              <p className="text-sm text-gray-400 mt-2 mb-8">
                Fill out the form below to get in touch.
              </p>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
                aria-busy={loading}
              >

                {/* Name */}

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Name
                    <span className="text-blue-400 ml-1">*</span>
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClasses}
                    maxLength={100}
                    disabled={loading}
                    required
                  />
                </div>

                {/* Email */}

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Email
                    <span className="text-blue-400 ml-1">*</span>
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClasses}
                    maxLength={254}
                    disabled={loading}
                    required
                  />
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Message
                    <span className="text-blue-400 ml-1">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={6}
                    maxLength={2000}
                    className={`${inputClasses} resize-y min-h-36`}
                    disabled={loading}
                    required
                  />

                  <p className="text-right text-xs text-gray-500 mt-2">
                    {form.message.length}/2000
                  </p>
                </div>

                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3
                             bg-blue-600 hover:bg-blue-500
                             text-white font-semibold
                             rounded-xl px-6 py-4
                             transition-colors duration-300
                             disabled:opacity-60
                             disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <FaSpinner
                        className="motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>

                {/* Submission Status */}

                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {status.message && (
                    <div
                      className={`flex items-start gap-3 p-4 rounded-xl
                                  border text-sm leading-relaxed ${
                        status.type === "success"
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : "bg-red-500/10 border-red-500/30 text-red-400"
                      }`}
                    >
                      {status.type === "success" ? (
                        <FaCheckCircle
                          className="shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      ) : (
                        <FaExclamationCircle
                          className="shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      )}

                      <span>{status.message}</span>
                    </div>
                  )}
                </div>

              </form>
            </div>
          </motion.div>

          {/* 3D Contact Experience */}

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="xl:col-span-7 flex flex-col gap-5"
          >
            <div
              className="relative flex-1 min-h-[350px]
                         md:min-h-[500px]
                         rounded-2xl overflow-hidden
                         bg-gradient-to-br from-slate-900
                         via-blue-950/40 to-black
                         border border-gray-700
                         hover:cursor-grab"
            >
              <div className="absolute inset-0">
                <ContactExperience />
              </div>
            </div>

            {/* Location Card */}

            <div
              className="flex items-center gap-4
                         bg-gray-800/40 border border-gray-700
                         rounded-2xl p-5"
            >
              <div
                className="w-12 h-12 shrink-0 rounded-xl
                           bg-blue-500/10 border border-blue-500/20
                           flex items-center justify-center
                           text-blue-400"
              >
                <FaMapMarkerAlt size={22} aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Based in India
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  NIT Manipur · Open to Relocation
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Closing Message */}

        <p className="text-center text-sm text-gray-500 mt-12">
          Open to software engineering, backend development,
          AI engineering, and collaborative projects.
        </p>

      </div>
    </section>
  );
};

export default Contact;