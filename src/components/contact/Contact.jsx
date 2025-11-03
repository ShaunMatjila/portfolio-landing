"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

export default function Contact() {

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "shaunmatjila@gmail.com",
      link: "mailto:shaunmatjila@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+27 (0) 76 793 0880",
      link: "tel:+27767930880"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "Pretoria, Gauteng, South Africa",
      link: null
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://linkedin.com/in/yourusername"
    },
    {
      name: "GitHub",
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com/yourusername"
    }
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-linear-to-b from-white via-blue-50 to-blue-100">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3 bg-blue-50 px-4 py-1.5 rounded-full"
          >
            Get in touch
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Contact Me
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-4">
            Have a project in mind or want to collaborate? I'd love to hear from you. Let's build something amazing together.
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
        </motion.div> */}

        {/* Contact Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                Let's Connect
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of the channels below.
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.link || undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`flex flex-col items-center text-center p-6 rounded-xl bg-white border-2 border-slate-200 hover:border-blue-300 transition-all duration-300 ${
                    info.link ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                    {info.icon}
                  </div>
                  <div className="text-sm font-semibold text-slate-500 mb-1">
                    {info.label}
                  </div>
                  <div className="text-slate-900 font-medium">
                    {info.value}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            {/* <div className="text-center">
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
                Follow Me
              </h4>
              <div className="flex gap-3 justify-center">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

