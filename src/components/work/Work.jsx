"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Work() {

  const projects = [
    {
      id: 1,
      title: "Membership Portal",
      description: "A comprehensive membership management platform that transforms how organizations onboard, engage, and retain members with powerful automation and analytics.",
      image: "/images/membership.png",
      technologies: ["Blade", "Laravel", "MySQL", "Tailwind CSS"],
      liveUrl: "http://www.membersportal.co.za/",
      category: "Frontend"
    },
    {
      id: 2,
      title: "SAECDTU Platform",
      description: "A modern web platform designed to streamline operations and enhance user engagement with intuitive interfaces and powerful features.",
      image: "/images/saecdtu.png",
      technologies: ["Blade", "Laravel", "MySQL", "Tailwind CSS"],
      liveUrl: "http://saecdtu.membersportal.co.za/",
      category: "Frontend"
    },
    {
      id: 3,
      title: "JCI Platform",
      description: "An innovative solution built to support organizational growth with seamless user experience and robust functionality.",
      image: "/images/jci.png",
      technologies: ["Blade", "Laravel", "MySQL", "Tailwind CSS"],
      liveUrl: "http://jcisa.membersportal.co.za/",
      category: "Frontend"
    }
  ];

  return (
    <section id="work" className="relative py-24 overflow-hidden bg-linear-to-b from-white via-blue-50 to-blue-100">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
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
            My Portfolio
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-4">
            A collection of projects I've built, showcasing my skills and passion for creating exceptional digital experiences.
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Project Card - White Card Style */}
              <div className="bg-white rounded-2xl shadow-md border-2 border-slate-200 overflow-hidden p-4 hover:border-blue-300 transition-all duration-300">
                {/* Image Section */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 space-y-4">
                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 leading-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-full border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.button
                    onClick={() => {
                      if (project.liveUrl !== "#") {
                        window.open(project.liveUrl, "_blank", "noopener,noreferrer");
                      }
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={project.liveUrl === "#"}
                    className={`w-full px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                      project.liveUrl !== "#"
                        ? "bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-md hover:shadow-lg cursor-pointer"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <span>
                        View Project
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

