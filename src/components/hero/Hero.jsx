"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Code2, Sparkles, ArrowRight, Mail, MapPin, Phone } from "lucide-react";

// ============================================================================
// OLD DESIGN - COMMENTED OUT FOR REFERENCE
// ============================================================================
/*
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-blue-950 to-indigo-950"></div>
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white backdrop-blur-sm shadow-sm mb-5">
              <span className="inline-block h-2 w-2 rounded-full bg-linear-to-r from-blue-400 to-indigo-400"></span>
              Available for opportunities
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.1] text-white mb-4">
              Hi, I'm
              <span className="block bg-linear-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent"> Shaun Matjila</span>
            </h1>
            <div className="mb-6">
              <motion.p
                className="text-xl lg:text-2xl font-semibold text-white/90"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Junior Software Developer - Frontend-focused
              </motion.p>
            </div>
            <p className="text-white/80 text-lg leading-relaxed max-w-2xl mb-8">
              I design and build fast, accessible interfaces that feel great to use. I enjoy taking messy ideas, shaping them into clear, beautiful products, and sweating the small details that make experiences memorable.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {["React", "TypeScript", "Tailwind", "Laravel", "Node.js"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1 text-sm text-white shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/20 pt-8">
              <div>
                <h3 className="text-white font-semibold mb-1">Email</h3>
                <p className="text-white/70 text-sm">shaunmatjila@gmail.com</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Phone</h3>
                <p className="text-white/70 text-sm">+27 (0) 76 793 0880</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Location</h3>
                <p className="text-white/70 text-sm">Pretoria, South Africa</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <TabsPanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
*/

// ============================================================================
// NEW DESIGN - MODERN FRONT-END DEVELOPER PORTFOLIO
// ============================================================================

// Typewriter component for letter-by-letter animation with loop
function TypewriterText({ text, delay = 0, speed = 100, eraseSpeed = 50, pauseTime = 2000, className = "" }) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      // Pause before erasing or before retyping
      const pauseTimeout = setTimeout(() => {
        setIsPaused(false);
        if (displayedText.length === text.length) {
          // Just finished typing, now start erasing
          setIsTyping(false);
          setCurrentIndex(text.length - 1);
        } else if (displayedText.length === 0) {
          // Just finished erasing, now start retyping
          setIsTyping(true);
          setCurrentIndex(0);
        }
      }, pauseTime);

      return () => clearTimeout(pauseTimeout);
    } else if (isTyping && currentIndex < text.length) {
      // Typing forward
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => {
          if (prev + 1 >= text.length) {
            // Finished typing, pause before erasing
            setIsPaused(true);
            return prev + 1;
          }
          return prev + 1;
        });
      }, currentIndex === 0 ? delay : speed);

      return () => clearTimeout(timeout);
    } else if (!isTyping && currentIndex >= 0) {
      // Erasing backward
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
        setCurrentIndex((prev) => {
          if (prev - 1 < 0) {
            // Finished erasing, pause before retyping
            setIsPaused(true);
            return -1;
          }
          return prev - 1;
        });
      }, eraseSpeed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay, speed, eraseSpeed, pauseTime, isTyping, isPaused, displayedText.length]);

  return (
    <span className={className}>
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-0.5 h-[1em] bg-current ml-1 align-middle"
      />
    </span>
  );
}

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15), transparent 50%)`,
            transition: "background 0.3s ease-out"
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300 backdrop-blur-sm mb-6"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block h-2 w-2 rounded-full bg-blue-400"
              />
              <span>Available for opportunities</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            </motion.div>

            {/* Main heading */}
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              <span className="text-white">Hi, I'm </span>
              <TypewriterText
                text="Shaun Matjila"
                delay={500}
                speed={120}
                className="bg-linear-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent"
              />
            </motion.h4>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-6"
            >
              <p className="text-lg sm:text-xl text-white/70 flex items-center gap-2">
                {/* <Code2 className="w-5 h-5 text-blue-400" /> */}
                Frontend Developer & UI Craftsman
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-white/80 leading-relaxed max-w-2xl mb-8"
            >
              I craft pixel-perfect, performant web experiences with modern technologies. 
              Passionate about clean code, intuitive design, and creating interfaces that users love.
            </motion.p>

            {/* CTA Buttons */}
            {/* <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button
                asChild
                size="lg"
                className="group bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-6 text-base font-semibold shadow-lg shadow-blue-500/30 rounded-xl"
              >
                <Link href="#projects" className="flex items-center gap-2">
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/20 bg-white/5 hover:bg-white/10 text-white px-8 py-6 text-base font-semibold rounded-xl backdrop-blur-sm"
              >
                <Link href="#contact" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Get In Touch
                </Link>
              </Button>
            </motion.div> */}

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mb-8"
            >
              <p className="text-sm text-white/60 mb-3 font-medium uppercase tracking-wider">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { 
                    name: "React", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                  { 
                    name: "Laravel (PHP)", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                  { 
                    name: "JavaScript", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                  { 
                    name: "Tailwind CSS", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                  { 
                    name: "Node.js", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                  { 
                    name: "MySQL", 
                    color: "from-blue-500 via-blue-600 to-indigo-500",
                    borderColor: "border-blue-500/30",
                    textColor: "text-blue-200"
                  },
                ].map((tech, index) => (
                  <motion.span
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    className={`inline-flex items-center gap-2 rounded-lg ${tech.borderColor} border bg-linear-to-r ${tech.color} bg-opacity-20 backdrop-blur-sm px-4 py-2 text-sm font-semibold ${tech.textColor} shadow-lg shadow-black/20 hover:shadow-xl hover:bg-opacity-30 hover:border-opacity-50 transition-all duration-300`}
                  >
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <ContactCard
                icon={<Mail className="w-4 h-4" />}
                label="Email"
                value="shaunmatjila@gmail.com"
                href="mailto:shaunmatjila@gmail.com"
              />
              <ContactCard
                icon={<Phone className="w-4 h-4" />}
                label="Phone"
                value="+27 76 793 0880"
                href="tel:+27767930880"
              />
              <ContactCard
                icon={<MapPin className="w-4 h-4" />}
                label="Location"
                value="Pretoria, GP"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Interactive Experience Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TabsPanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href }) {
  const content = (
    <div className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 hover:bg-white/10 transition-all duration-300 hover:border-blue-500/30">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 text-blue-400">{icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-white/60 uppercase tracking-wider mb-1 font-medium">
            {label}
          </p>
          <p className="text-sm text-white font-medium truncate">{value}</p>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}

function TabsPanel() {
  const tabs = ["Experience", "Skills", "Education"];
  const [active, setActive] = useState("Experience");

  return (
    <div className="relative w-full">
      {/* Glow effect */}
      <div className="absolute -inset-4 rounded-3xl bg-linear-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 blur-2xl animate-pulse"></div>

      {/* Main card */}
      <div className="relative rounded-2xl border border-white/20 bg-linear-to-br from-white/10 to-white/5 backdrop-blur-xl shadow-2xl p-6 sm:p-8 overflow-hidden">
        {/* Animated border gradient */}
        <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 opacity-50 -z-10 blur-xl"></div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((t) => (
              <motion.button
                key={t}
                onClick={() => setActive(t)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  active === t
                    ? "border-blue-400/60 bg-linear-to-r from-blue-500/30 to-cyan-500/30 text-blue-200 shadow-lg shadow-blue-500/30 backdrop-blur-sm"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                {t}
              </motion.button>
            ))}
          </div>

          {/* Tab content */}
          <div className="min-h-[320px]">
            {active === "Experience" && (
              <motion.div
                key="exp"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <ExpItem
                  title="Junior Developer"
                  meta="2024 — Present"
                  points={["Web applications", "Design systems with Tailwind", "API integration & testing", "Performance optimization & accessibility"]}
                />
                <ExpItem
                  title="Intern Developer"
                  meta="2022 — 2023"
                  points={["UI implementation", "Bug fixes & QA", "Docs and handover", "Code reviews & collaboration"]}
                />
              </motion.div>
            )}

            {active === "Skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <SkillBar label="React" value={85} color="from-blue-500 to-cyan-500" />
                <SkillBar label="JavaScript" value={70} color="from-blue-600 to-blue-400" />
                <SkillBar label="Tailwind CSS" value={90} color="from-cyan-500 to-blue-500" />
                <SkillBar label="Laravel (PHP)" value={70} color="from-red-500 to-orange-500" />
                <SkillBar label="Angular" value={65} color="from-red-600 to-red-400" />
                <SkillBar label="Node.js" value={80} color="from-green-500 to-emerald-500" />
              </motion.div>
            )}

            {active === "Education" && (
              <motion.div
                key="education"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <EducationItem
                  degree="Adv. Dip Business Information Technology"
                  institution="Incomplete"
                  period="2024 — 2024"
                  description="Advanced studies in business information technology"
                  isIncomplete={true}
                />
                <EducationItem
                  degree="Dip. Business Information Technology"
                  institution="Completed"
                  period="2021 — 2023"
                  description="Comprehensive program covering IT and business systems"
                />
                <EducationItem
                  degree="HCert. Physical Science"
                  institution="Completed"
                  period="2020 — 2020"
                  description="Foundation in physical sciences and mathematics"
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpItem({ title, meta, points }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.3)" }}
      className="rounded-xl border border-white/10 bg-linear-to-br from-white/10 to-white/5 backdrop-blur-sm p-5 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-3">
        <h4 className="font-semibold text-white text-sm sm:text-base">{title}</h4>
        <span className="text-xs text-blue-300 bg-blue-500/20 border border-blue-500/30 px-2.5 py-1 rounded-full font-medium">{meta}</span>
      </div>
      <ul className="mt-3 grid gap-2.5 text-sm text-white/80 list-none">
        {points.map((p, index) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-linear-to-r from-blue-400 to-cyan-400 shrink-0"></span>
            <span>{p}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function SkillBar({ label, value, color }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-2.5">
        <span className="text-white font-semibold">{label}</span>
        <span className="text-blue-300 text-xs font-medium bg-blue-500/20 px-2 py-0.5 rounded-full">{value}%</span>
      </div>
      <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden backdrop-blur-sm shadow-inner">
        <motion.div
          className={`h-full rounded-full bg-linear-to-r ${color} shadow-lg relative`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
        </motion.div>
      </div>
    </div>
  );
}

function EducationItem({ degree, institution, period, description, isIncomplete }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, borderColor: isIncomplete ? "rgba(251, 146, 60, 0.3)" : "rgba(59, 130, 246, 0.3)" }}
      className="rounded-xl border border-white/10 bg-linear-to-br from-white/10 to-white/5 backdrop-blur-sm p-5 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-2">
        <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">{degree}</h4>
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
          isIncomplete 
            ? "text-orange-300 bg-orange-500/20 border-orange-500/30" 
            : "text-blue-300 bg-blue-500/20 border-blue-500/30"
        }`}>
          {period}
        </span>
      </div>
      <p className={`text-sm mb-2 font-medium ${
        isIncomplete ? "text-orange-300" : "text-blue-300"
      }`}>
        {institution}
      </p>
      <p className="text-sm text-white/70 leading-relaxed">{description}</p>
    </motion.div>
  );
}
