import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Video,
  Settings,
  Users,
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Award,
  Calendar,
  Clock,
  Compass,
} from "lucide-react";

const TNR = "'Figtree', 'Inter', system-ui, -apple-system, sans-serif";

const EDUCATION_PROGRAMS = [
  {
    id: "bootcamp",
    title: "Bootcamp",
    subtitle: "Learn Skills. Build Projects. Become Industry-Ready.",
    icon: GraduationCap,
    accentColor: "#2563EB",
    badgeBg: "rgba(37,99,235,0.1)",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    points: [
      "AI & Machine Learning Bootcamp",
      "Data Science & Analytics",
      "Python & Full-Stack Development",
      "Generative AI & LLM Development",
      "Hands-on industry projects",
      "Certification and career support",
    ],
    buttonText: "Explore Bootcamps",
    route: "/contact?program=Bootcamp",
  },
  {
    id: "seminar",
    title: "Seminar",
    subtitle: "Discover Technology. Learn from Experts.",
    icon: Video,
    accentColor: "#059669",
    badgeBg: "rgba(5,150,105,0.1)",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop",
    points: [
      "AI and emerging technology seminars",
      "Industry trends and insights",
      "Expert guest lectures",
      "Technical awareness sessions",
      "Career opportunities and networking",
    ],
    buttonText: "View Upcoming Seminars",
    route: "/contact?program=Seminar",
  },
  {
    id: "workshop",
    title: "Workshop",
    subtitle: "Learn by Doing. Create by Building.",
    icon: Settings,
    accentColor: "#D97706",
    badgeBg: "rgba(217,119,6,0.1)",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    points: [
      "Python programming workshops",
      "Machine Learning implementation",
      "Generative AI and LLM workshops",
      "Data Analytics with Python",
      "Live coding and practical exercises",
      "Real-world problem solving",
    ],
    buttonText: "Explore Workshops",
    route: "/contact?program=Workshop",
  },
  {
    id: "mentorship",
    title: "Mentorship",
    subtitle: "Expert Guidance. Better Career Decisions.",
    icon: Users,
    accentColor: "#7C3AED",
    badgeBg: "rgba(124,58,237,0.1)",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    points: [
      "One-to-one technical mentoring",
      "Personalized learning roadmaps",
      "Resume and LinkedIn improvement",
      "Interview preparation",
      "Project guidance",
      "Career planning",
    ],
    buttonText: "Find a Mentor",
    route: "/contact?program=Mentorship",
  },
  {
    id: "internship",
    title: "Internship Programs",
    subtitle: "Gain Real-World Experience. Build Your Career.",
    icon: Briefcase,
    accentColor: "#0284C7",
    badgeBg: "rgba(2,132,199,0.1)",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
    points: [
      "Industry-oriented internship opportunities",
      "Work on live, practical projects",
      "AI, ML, Data Science and Software Development",
      "Guidance from experienced mentors",
      "Technical skill development",
      "Performance-based certification",
    ],
    buttonText: "Explore Internships",
    route: "/contact?program=Internship",
  },
  {
    id: "corporate",
    title: "Corporate Training",
    subtitle: "Empower Teams. Upgrade Skills. Drive Innovation.",
    icon: Building2,
    accentColor: "#6366F1",
    badgeBg: "rgba(99,102,241,0.1)",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    points: [
      "Customized technical training programs",
      "AI and Machine Learning training",
      "Data Science and Analytics",
      "Generative AI and automation",
      "Employee upskilling and reskilling",
      "Hands-on, project-based learning",
      "Online and onsite training options",
    ],
    buttonText: "Enquire for Corporate Training",
    route: "/contact?program=Corporate+Training",
  },
];

export default function Education() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        color: "#0F172A",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background radial gradient mesh */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79,70,229,0.08) 0%, transparent 60%), radial-gradient(circle at 85% 30%, rgba(2,132,199,0.06) 0%, transparent 50%), #F8FAFC",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
        {/* â”€â”€ HERO HEADER â”€â”€ */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-5"
            style={{
              background: "rgba(79,70,229,0.08)",
              border: "1px solid rgba(79,70,229,0.22)",
              color: "#4338CA",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Education & Career Programs
          </div>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5"
            style={{
              fontFamily: TNR,
              fontStyle: "normal",
              color: "#0F172A",
              lineHeight: 1.15,
            }}
          >
            Empowering the Next Generation of{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Tech Leaders
            </span>
          </h1>

          <p
            className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
            style={{ maxWidth: "680px", margin: "0 auto" }}
          >
            Industry-focused learning programs designed to build practical skills,
            provide hands-on experience, and prepare students and professionals
            for successful careers in technology.
          </p>
        </div>

        {/* â”€â”€ 6-CARD GRID (3 COLUMNS x 2 ROWS) â”€â”€ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {EDUCATION_PROGRAMS.map((prog) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col rounded-2xl overflow-hidden"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 20px -2px rgba(15,23,42,0.05)",
                }}
              >
                {/* Top Image & Content Split */}
                <div className="flex flex-col sm:flex-row h-full p-4 sm:p-5 gap-4">
                  {/* Image container on left */}
                  <div
                    className="w-full sm:w-[38%] h-44 sm:h-auto rounded-xl overflow-hidden flex-shrink-0"
                    style={{ background: "#F1F5F9" }}
                  >
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>

                  {/* Content on right */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Title & Icon Header */}
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{
                            background: prog.badgeBg,
                            border: `1px solid ${prog.accentColor}30`,
                          }}
                        >
                          <Icon className="w-4 h-4" style={{ color: prog.accentColor }} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">
                          {prog.title}
                        </h3>
                      </div>

                      {/* Subtitle */}
                      <p className="text-xs font-medium text-slate-500 mb-3.5 leading-snug">
                        {prog.subtitle}
                      </p>

                      {/* Bullet points list */}
                      <ul className="space-y-1.5 mb-5">
                        {prog.points.map((pt, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                              style={{ color: prog.accentColor }}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA Button */}
                    <Link
                      to={prog.route}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white transition-all duration-200"
                      style={{
                        background: "#0F2147",
                        boxShadow: "0 2px 8px rgba(15,33,71,0.25)",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#1E3A8A")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#0F2147")}
                    >
                      {prog.buttonText}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* â”€â”€ BOTTOM ENROLLMENT BANNER â”€â”€ */}
        <div
          className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-12 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(37,99,235,0.06) 0%, rgba(124,58,237,0.06) 100%)",
            border: "1px solid rgba(79,70,229,0.18)",
          }}
        >
          <h2
            className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3"
            style={{ fontFamily: TNR, fontStyle: "normal" }}
          >
            Ready to Accelerate Your Career?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-7">
            Talk to our academic counsellors today to find the right program, schedule, and scholarship opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)",
                boxShadow: "0 4px 14px rgba(37,99,235,0.3)",
              }}
            >
              Get In Touch With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
