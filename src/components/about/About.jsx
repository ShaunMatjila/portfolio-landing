"use client";

import { motion } from "framer-motion";
import { Code2, Lightbulb, Rocket, BookOpen, Dumbbell, TrendingUp, Palette, Music, Gamepad2 } from "lucide-react";
import { useState } from "react";
import AnimatedBackground from "../background/AnimatedBackground";

export default function About() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const values = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code that others can understand and build upon"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Problem Solving",
      description: "Breaking down complex challenges into elegant, user-friendly solutions"
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Continuous Learning",
      description: "Staying current with latest technologies and best practices in web development"
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design Detail",
      description: "Obsessing over pixels, animations, and micro-interactions that delight users"
    }
  ];

  const interests = [
    { icon: <BookOpen className="w-5 h-5" />, label: "Learning" },
    { icon: <Dumbbell className="w-5 h-5" />, label: "Fitness" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "Improving" },
    { icon: <Music className="w-5 h-5" />, label: "Music" },
    // { icon: <Gamepad2 className="w-5 h-5" />, label: "Gaming" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Reading" }
  ];

  const stats = [
    { number: "2", label: "Years Coding" },
    { number: "3", label: "Projects Built" },
    { number: "5+", label: "Technologies" },
    { number: "100%", label: "Dedication" }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground variant="absolute" />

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
            Get to know me
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-slate-700 leading-relaxed">
                Hi! I'm Shaun, a passionate junior developer based in Pretoria, South Africa. What started as curiosity about how websites work has evolved into a deep love for transforming designs into functional, beautiful digital experiences.
              </p>
              
              <p className="text-lg text-slate-700 leading-relaxed">
                I specialize in building responsive, accessible web applications using modern frameworks like <span className="font-semibold text-blue-600">React</span>, <span className="font-semibold text-blue-600">AngularJS</span>, and <span className="font-semibold text-blue-600">Laravel</span>. I'm passionate about writing clean, maintainable code and crafting seamless user experiences that are both intuitive and delightful to use.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                Beyond coding, I'm constantly exploring new technologies, contributing to open-source projects, and staying curious about what's next in web development. I believe in continuous learning and pushing the boundaries of what we can achieve on the web.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                I'm actively seeking opportunities to grow as a developer, contribute to meaningful projects, and collaborate with talented teams who share my passion for creating exceptional digital experiences.
              </p>
            </div>

            {/* Interests */}
            <div className="pt-6">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                When I'm Not Coding
              </h3>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <motion.div
                    key={interest.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-slate-200 text-slate-700 font-medium shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
                  >
                    {interest.icon}
                    <span>{interest.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
              <div className="sticky top-24 space-y-6">
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-6">Quick Stats</h3>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ y: -4 }}
                      className="group"
                    >
                      <div className="relative rounded-xl bg-white border-2 border-slate-200 p-6 shadow-md hover:shadow-lg hover:border-blue-300 transition-all duration-300">
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 200 }}
                          className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors"
                        >
                          {stat.number}
                        </motion.div>
                        <div className="text-sm font-semibold text-slate-600 uppercase tracking-wider">
                          {stat.label}
                        </div>
                        {/* Decorative gradient on hover */}
                        <div className="absolute inset-0 rounded-xl bg-linear-to-br from-blue-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Download Resume CTA */}
                <motion.a
                  href="/Shaun Matjila Resume CV (4).pdf"
                  download="Shaun-Matjila-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 px-6 py-3 bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 inline-block text-center"
                >
                  Download Resume
                </motion.a>
              </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 text-center mb-10">
            What I Value
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="group relative"
              >
                <div className={`relative rounded-2xl bg-white border-2 p-6 shadow-lg transition-all duration-300 ${
                  hoveredCard === index 
                    ? 'border-blue-400 shadow-2xl -translate-y-2' 
                    : 'border-slate-200 hover:border-blue-300'
                }`}>
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-all duration-300 ${
                    hoveredCard === index
                      ? 'bg-linear-to-br from-blue-600 to-cyan-600 text-white scale-110'
                      : 'bg-blue-50 text-blue-600 group-hover:bg-blue-100'
                  }`}>
                    {value.icon}
                  </div>

                  {/* Content */}
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {value.description}
                  </p>

                  {/* Hover gradient effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-linear-to-br from-blue-600/5 to-cyan-600/5 transition-opacity duration-300 -z-10 ${
                    hoveredCard === index ? 'opacity-100' : 'opacity-0'
                  }`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}