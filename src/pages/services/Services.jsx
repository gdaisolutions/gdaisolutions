import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Cpu,
  Megaphone,
  Cloud,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Mail,
  ChevronRight,
  Video,
} from "lucide-react";
import servicesBanner from "../../assets/services-banner.jpg";

const FONT = "'Figtree', 'Inter', system-ui, -apple-system, sans-serif";

const SERVICES_DATA = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    icon: Code2,
    color: "#4F46E5",
    badgeBg: "rgba(79, 70, 229, 0.08)",
    items: [
      "Web Application Development",
      "Mobile App Development",
      "UI/UX Design",
      "API Development & Integration",
      "Software Maintenance & Support",
      "IT Consulting & Digital Transformation",
    ],
  },
  {
    id: "ai-services",
    title: "AI Services",
    icon: Brain,
    color: "#7C3AED",
    badgeBg: "rgba(124, 58, 237, 0.08)",
    items: [
      "AI-Powered Business Automation",
      "Machine Learning Solutions",
      "Generative AI Applications",
      "AI Chatbots & Virtual Assistants",
      "Predictive Analytics",
      "Natural Language Processing (NLP)",
      "Computer Vision Solutions",
      "AI Integration for Existing Systems",
    ],
  },
  {
    id: "iot-services",
    title: "IoT Services",
    icon: Cpu,
    color: "#2563EB",
    badgeBg: "rgba(37, 99, 235, 0.08)",
    items: [
      "IoT Device Development",
      "IoT Integration & Deployment",
      "IoT Platform Development",
      "Real-Time Monitoring Solutions",
      "Smart Automation Solutions",
      "Industrial IoT (IIoT) Solutions",
      "IoT Data Analytics",
      "IoT Security Solutions",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: Megaphone,
    color: "#9333EA",
    badgeBg: "rgba(147, 51, 234, 0.08)",
    items: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing (SMM)",
      "Meta Ads (Facebook & Instagram Ads)",
      "Google Ads & PPC Campaigns",
      "Content Marketing",
      "Email Marketing",
      "Brand Strategy & Promotion",
      "Social Media Management",
      "Influencer & Video Marketing",
      "Online Reputation Management (ORM)",
      "Performance Marketing & Lead Generation",
      "Organic Social Media Growth",
    ],
  },
  {
    id: "cloud-services",
    title: "Cloud Services",
    icon: Cloud,
    color: "#0284C7",
    badgeBg: "rgba(2, 132, 199, 0.08)",
    items: [
      "Cloud Migration Services",
      "Cloud Infrastructure Setup",
      "DevOps & CI/CD Automation",
      "Server Management & Monitoring",
      "Cloud Security Solutions",
      "Kubernetes & Containerization",
      "Backup & Disaster Recovery",
      "SaaS Deployment & Optimization",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing Services",
    icon: Video,
    color: "#8B5CF6",
    badgeBg: "rgba(139, 92, 246, 0.08)",
    items: [
      "Professional Video Editing",
      "Corporate & Promotional Videos",
      "Social Media Reels & Shorts",
      "Motion Graphics & Animation",
      "Color Correction & Grading",
      "Audio Editing & Enhancement",
      "Subtitles & Captioning",
      "YouTube Video Editing",
    ],
  },
];

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        color: "#0F172A",
        fontFamily: FONT,
      }}
    >
      {/* Background soft gradient mesh */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% -5%, rgba(124,58,237,0.06) 0%, transparent 60%), radial-gradient(circle at 90% 25%, rgba(37,99,235,0.04) 0%, transparent 50%), #F8FAFC",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-24">
        {/* â”€â”€ TOP HERO / BANNER SECTION â”€â”€ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-5"
              style={{
                background: "rgba(124, 58, 237, 0.08)",
                border: "1px solid rgba(124, 58, 237, 0.2)",
                color: "#7C3AED",
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Technology & AI Solutions
            </div>

            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight mb-5"
              style={{
                fontFamily: FONT,
                color: "#0A1124",
                lineHeight: 1.22,
                textTransform: "uppercase",
                letterSpacing: "-0.015em",
              }}
            >
              End-to-End Technology Solutions For Your Business Growth
            </h1>

            <p
              className="text-sm sm:text-base leading-relaxed font-medium uppercase tracking-wide"
              style={{
                color: "#4D5874",
                maxWidth: "650px",
                lineHeight: 1.7,
              }}
            >
              We deliver a wide range of AI-powered, digital, and software solutions designed to help startups, SMEs, and enterprises innovate, automate, and scale with confidence.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div
              className="relative w-full max-w-md rounded-3xl overflow-hidden p-2.5 transition-all duration-300 hover:shadow-xl"
              style={{
                background: "linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)",
                border: "1px solid rgba(124, 58, 237, 0.18)",
                boxShadow: "0 16px 36px -10px rgba(67, 56, 202, 0.12)",
              }}
            >
              <img
                src={servicesBanner}
                alt="AI, Cloud, and Software Ecosystem"
                className="w-full h-auto rounded-2xl object-cover"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>

        {/* â”€â”€ 5 SERVICE COLUMNS / CARDS GRID â”€â”€ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIdx === index;

            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300"
                style={{
                  background: "#FFFFFF",
                  border: isHovered
                    ? `1px solid ${service.color}55`
                    : "1px solid #E2E8F0",
                  boxShadow: isHovered
                    ? `0 18px 36px -10px ${service.color}25, 0 4px 12px rgba(15,23,42,0.04)`
                    : "0 4px 18px -2px rgba(15,23,42,0.05)",
                }}
              >
                <div>
                  {/* Icon Container */}
                  <div className="flex justify-center mb-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: service.badgeBg,
                        border: `1.5px solid ${service.color}35`,
                        boxShadow: `0 4px 14px -2px ${service.color}20`,
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: service.color }} />
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3
                    className="text-center font-extrabold text-base sm:text-lg mb-3 tracking-tight"
                    style={{
                      color: "#0A1124",
                      lineHeight: 1.3,
                      minHeight: "2.8rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Decorative divider line */}
                  <div className="flex justify-center mb-6">
                    <div
                      className="h-1 rounded-full transition-all duration-300"
                      style={{
                        width: isHovered ? "42px" : "28px",
                        background: `linear-gradient(90deg, ${service.color}, #A855F7)`,
                      }}
                    />
                  </div>

                  {/* Bullet list */}
                  <ul className="space-y-3 mb-8">
                    {service.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-2.5 text-[0.8rem] font-semibold tracking-wide uppercase"
                        style={{
                          color: "#334155",
                          lineHeight: 1.55,
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                          style={{
                            background: service.color,
                            boxShadow: `0 0 6px ${service.color}60`,
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inquire CTA Button */}
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 group no-underline"
                  style={{
                    background: isHovered
                      ? `linear-gradient(135deg, ${service.color} 0%, #1E1B4B 100%)`
                      : "#0F172A",
                    boxShadow: isHovered
                      ? `0 6px 18px ${service.color}40`
                      : "0 2px 8px rgba(15,23,42,0.15)",
                  }}
                >
                  <span>Inquire Now</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* â”€â”€ BOTTOM CTA STRIP â”€â”€ */}
        <div
          className="mt-16 sm:mt-20 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 60%, #312E81 100%)",
            boxShadow: "0 20px 40px -15px rgba(15,23,42,0.3)",
          }}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Tailored Engineering & Delivery
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              Ready to accelerate your technology roadmap?
            </h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Talk directly with our solution architects to design, build, and deploy high-impact software, AI, and cloud architectures.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
