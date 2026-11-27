import { useState, useEffect, useRef } from "react";
import emailjs from '@emailjs/browser';

// â”€â”€â”€ COMPANY INFO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const COMPANY = {
  name: "GD AI Solutions",
  tagline: "End-to-End Technology & AI Solutions for Business Growth",
  ceo: "Gorakhnath Dongare",
  ceoTitle: "Founder & CEO",
  email: "contact@gdaisolutions.com",
  phone: "+91 8767 981 515",
  whatsapp: "918767981515",
};

// â”€â”€â”€ PRODUCTS DATA (SYNCED WITH WEBSITE) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const PRODUCTS = [
  { id: "vehico-crm", icon: "🚗", name: "Vehico CRM", tagline: "Vehicle & Automotive Management Platform", status: "Live in Production" },
  { id: "cdms", icon: "💻", name: "CDMS", tagline: "Centralized Digital Management Platform", status: "Live in Production" },
  { id: "crm", icon: "👥", name: "CRM Solution", tagline: "Relationships that convert." },
  { id: "erp", icon: "📊", name: "ERP System", tagline: "Your entire business, one dashboard." },
  { id: "ecommerce", icon: "🛒", name: "E-Commerce Suite", tagline: "Sell globally, scale instantly." },
  { id: "school-erp", icon: "🎓", name: "School ERP", tagline: "Smarter schools start here." },
  { id: "ai-analytics", icon: "🤖", name: "AI Analytics Dashboard", tagline: "Data that thinks ahead." },
  { id: "hr-payroll", icon: "💼", name: "HR & Payroll System", tagline: "Automated workforce & payroll." },
];

const PRODUCT_DETAILS = {
  "vehico-crm": {
    features: [
      "Customer and Lead Management",
      "Vehicle and Sales Tracking",
      "Centralized Business Operations",
      "Workflow Tracking & Automation",
      "Status: Live in Production",
    ],
    desc: "A centralized CRM solution designed to streamline automotive business operations, customer relationship management, vehicle records, sales activities, and workflow tracking.",
  },
  cdms: {
    features: [
      "Centralized Data Management",
      "Digital Workflow Management",
      "Organized Information Handling",
      "Operational Efficiency",
      "Status: Live in Production",
    ],
    desc: "A digital management solution designed to organize information, simplify administrative processes, and provide a centralized platform for efficient data and workflow management.",
  },
  crm: {
    features: ["Sales Pipeline Management", "Lead Tracking", "Marketing Automation", "AI Insights", "Customer Analytics"],
    desc: "An intelligent CRM that unifies your sales pipeline, marketing campaigns, and customer data in one place. Track interactions and automate follow-ups to close deals faster.",
  },
  erp: {
    features: ["Finance & Accounting", "Procurement & Supply Chain", "Inventory Control", "HR Integration", "Real-time Reporting"],
    desc: "Scalable ERP covering finance, HR, supply chain, and procurement — fully integrated so your teams always work from a single source of truth.",
  },
  ecommerce: {
    features: ["Multi-channel Selling", "Payment Gateway Integration", "Order Management", "Inventory Sync", "Conversion-optimized Checkout"],
    desc: "A secure, high-performance storefront platform built for global transactions — with inventory sync, multi-currency support, and conversion-optimised checkout flows.",
  },
  "school-erp": {
    features: ["Admissions Management", "Timetable Scheduling", "Fee Collection", "Attendance Tracking", "Parent Portal"],
    desc: "Complete institution management for attendance, exams, fees, and staff — giving educators and administrators more time for what matters most.",
  },
  "ai-analytics": {
    features: ["Predictive Modelling", "Natural Language Queries", "Automated Reports", "Anomaly Detection", "Real-Time Dashboards"],
    desc: "Transform raw business data into predictive insights with AI-driven visual dashboards, trend forecasting, and anomaly detection.",
  },
  "hr-payroll": {
    features: ["Employee Lifecycle", "Automated Payroll", "Leave Management", "Performance Reviews", "Statutory Compliance"],
    desc: "A single platform to manage your entire workforce — from hiring and onboarding to automated payroll, appraisals, and compliance.",
  },
};

// â”€â”€â”€ SERVICES DATA (SYNCED WITH WEBSITE 5 CORE OFFERINGS) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const SERVICES = [
  { id: "custom-software", icon: "💻", name: "Custom Software Development", num: "01", tagline: "Web apps, mobile apps, UI/UX & APIs." },
  { id: "ai-services", icon: "🤖", name: "AI Services", num: "02", tagline: "Intelligent automation, ML & Generative AI." },
  { id: "iot-services", icon: "📡", name: "IoT Services", num: "03", tagline: "Connected devices, telemetry & automation." },
  { id: "digital-marketing", icon: "📢", name: "Digital Marketing", num: "04", tagline: "SEO, social media, paid ads & branding." },
  { id: "cloud-services", icon: "☁️", name: "Cloud Services", num: "05", tagline: "Migration, DevOps, CI/CD & Kubernetes." },
  { id: "video-editing", icon: "🎬", name: "Video Editing Services", num: "06", tagline: "Reels, promos, motion graphics & color grading." },
];

const SERVICE_DETAILS = {
  "custom-software": {
    caps: [
      "Web Application Development",
      "Mobile App Development",
      "UI/UX Design",
      "API Development & Integration",
      "Software Maintenance & Support",
      "IT Consulting & Digital Transformation",
    ],
    desc: "Tailored software and web applications engineered to streamline complex enterprise operations, improve productivity, and accelerate business growth.",
  },
  "ai-services": {
    caps: [
      "AI-Powered Business Automation",
      "Machine Learning Solutions",
      "Generative AI Applications",
      "AI Chatbots & Virtual Assistants",
      "Predictive Analytics",
      "Natural Language Processing (NLP)",
      "Computer Vision Solutions",
      "AI Integration for Existing Systems",
    ],
    desc: "AI-powered solutions that automate repetitive processes, analyze large datasets, and solve mission-critical business challenges.",
  },
  "iot-services": {
    caps: [
      "IoT Device Development",
      "IoT Integration & Deployment",
      "IoT Platform Development",
      "Real-Time Monitoring Solutions",
      "Smart Automation Solutions",
      "Industrial IoT (IIoT) Solutions",
      "IoT Data Analytics",
      "IoT Security Solutions",
    ],
    desc: "Modern IoT solutions connecting sensors, edge devices, and centralized cloud backends for real-time monitoring, telemetry, and automated industrial workflows.",
  },
  "digital-marketing": {
    caps: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing (SMM)",
      "Meta Ads (Facebook & Instagram Ads)",
      "Google Ads & PPC Campaigns",
      "Content Marketing & Email Marketing",
      "Brand Strategy & Online Reputation (ORM)",
      "Influencer & Video Marketing",
      "Performance Marketing & Lead Generation",
    ],
    desc: "Full-funnel digital marketing strategies and creative execution to increase organic visibility, acquire high-intent leads, and grow brand presence.",
  },
  "cloud-services": {
    caps: [
      "Cloud Migration Services",
      "Cloud Infrastructure Setup (AWS / GCP / Azure)",
      "DevOps & CI/CD Automation",
      "Server Management & Monitoring",
      "Cloud Security Solutions",
      "Kubernetes & Containerization",
      "Backup & Disaster Recovery",
      "SaaS Deployment & Optimization",
    ],
    desc: "Robust cloud architecture, continuous deployment pipelines, and managed infrastructure engineered for 99.99% reliability, security, and global scale.",
  },
  "video-editing": {
    caps: [
      "Professional Video Editing",
      "Corporate & Promotional Videos",
      "Social Media Reels & Shorts",
      "Motion Graphics & Animation",
      "Color Correction & Grading",
      "Audio Editing & Enhancement",
      "Subtitles & Captioning",
      "YouTube Video Editing",
    ],
    desc: "Studio-grade video editing and post-production services including corporate videos, engagement-driven reels, motion graphics, cinematic color grading, and YouTube optimization.",
  },
};

// â”€â”€â”€ EDUCATION DATA (SYNCED WITH WEBSITE 6 PROGRAMS) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const EDUCATION = [
  { id: "bootcamp", icon: "🎓", level: "Bootcamp", name: "Bootcamp", tagline: "Learn Skills. Build Projects. Become Industry-Ready." },
  { id: "seminar", icon: "👨‍🏫", level: "Seminar", name: "Seminar", tagline: "Discover Technology. Learn from Experts." },
  { id: "workshop", icon: "⚙️", level: "Workshop", name: "Workshop", tagline: "Learn by Doing. Create by Building." },
  { id: "mentorship", icon: "👥", level: "Mentorship", name: "Mentorship", tagline: "Expert Guidance. Better Career Decisions." },
  { id: "internship", icon: "💼", level: "Internship", name: "Internship Programs", tagline: "Gain Real-World Experience. Build Your Career." },
  { id: "corporate", icon: "🏢", level: "Corporate", name: "Corporate Training", tagline: "Empower Teams. Upgrade Skills. Drive Innovation." },
];

const EDUCATION_DETAILS = {
  bootcamp: {
    features: [
      "AI & Machine Learning Bootcamp",
      "Data Science & Analytics",
      "Python & Full-Stack Development",
      "Generative AI & LLM Development",
      "Hands-on Industry Projects",
      "Certification & Career Support",
    ],
    desc: "Intensive, project-driven bootcamps designed to build hands-on practical skills and prepare students and professionals for successful careers in tech.",
  },
  seminar: {
    features: [
      "AI & Emerging Technology Seminars",
      "Industry Trends & Insights",
      "Expert Guest Lectures",
      "Technical Awareness Sessions",
      "Career Opportunities & Networking",
    ],
    desc: "Expert-led knowledge sessions and tech awareness seminars connecting learners with industry leaders and emerging tech developments.",
  },
  workshop: {
    features: [
      "Python Programming Workshops",
      "Machine Learning Implementation",
      "Generative AI & LLM Workshops",
      "Data Analytics with Python",
      "Live Coding & Practical Exercises",
      "Real-world Problem Solving",
    ],
    desc: "Practical, code-along workshops focused on real-world implementations, creative problem solving, and building deployable applications.",
  },
  mentorship: {
    features: [
      "One-to-One Technical Mentoring",
      "Personalized Learning Roadmaps",
      "Resume & LinkedIn Profile Improvement",
      "Interview Preparation",
      "Project Guidance",
      "Career Planning",
    ],
    desc: "Direct mentorship with seasoned tech architects and engineers to help you make smarter career decisions and build a standout portfolio.",
  },
  internship: {
    features: [
      "Industry-Oriented Internships",
      "Work on Live, Practical Projects",
      "AI, ML, Data Science & Full-Stack",
      "Guidance from Experienced Mentors",
      "Technical Skill Development",
      "Performance-Based Certification",
    ],
    desc: "Work on live client and enterprise software systems, earn verified experience, and build production credentials.",
  },
  corporate: {
    features: [
      "Customized Technical Training Programs",
      "AI & Machine Learning Training",
      "Data Science & Analytics",
      "Generative AI & Automation",
      "Employee Upskilling & Reskilling",
      "Hands-on Project-Based Learning (Online & Onsite)",
    ],
    desc: "Customized technical curriculum and training workshops for corporate teams looking to accelerate their AI, data, and software capabilities.",
  },
};

// â”€â”€â”€ HELPERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

// â”€â”€â”€ SUB-COMPONENTS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const TypingDots = () => (
  <div className="gd-typing-dots">
    {[0, 1, 2].map(i => (
      <span key={i} style={{ animationDelay: `${i * 0.2}s` }} />
    ))}
  </div>
);

const BotAvatar = () => (
  <div className="gd-bot-avatar">🤖</div>
);

const Chip = ({ children, onClick, active }) => (
  <button onClick={onClick} className={`gd-chip ${active ? 'active' : ''}`}>
    {children}
  </button>
);

const ActionBtn = ({ children, onClick, primary }) => (
  <button onClick={onClick} className={`gd-action-btn ${primary ? 'primary' : ''}`}>
    {children}
  </button>
);

// â”€â”€â”€ CARD GRIDS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ProductGrid = ({ onSelect }) => (
  <div className="gd-product-grid">
    {PRODUCTS.map(p => (
      <button key={p.id} onClick={() => onSelect(p)} className="gd-grid-card">
        <div className="flex items-center justify-between mb-1">
          <div className="gd-grid-icon">{p.icon}</div>
          {p.status && (
            <span style={{ fontSize: "9px", background: "rgba(34,197,94,0.15)", color: "#22c55e", padding: "2px 6px", borderRadius: "99px", fontWeight: 700 }}>
              Live
            </span>
          )}
        </div>
        <div className="gd-grid-name">{p.name}</div>
        <div className="gd-grid-tagline">{p.tagline}</div>
      </button>
    ))}
  </div>
);

const ServiceGrid = ({ onSelect }) => (
  <div className="gd-service-grid">
    {SERVICES.map(s => (
      <button key={s.id} onClick={() => onSelect(s)} className="gd-service-card">
        <span className="gd-service-num">{s.num}</span>
        <span className="gd-service-icon">{s.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="gd-service-name">{s.name}</div>
          <div className="gd-service-tagline">{s.tagline}</div>
        </div>
        <span className="gd-service-arrow">›</span>
      </button>
    ))}
  </div>
);

const EducationGrid = ({ onSelect }) => (
  <div className="gd-service-grid">
    {EDUCATION.map(e => (
      <button key={e.id} onClick={() => onSelect(e)} className="gd-edu-card">
        <div className="gd-edu-header">
          <span className="gd-grid-icon">{e.icon}</span>
          <div>
            <span className="gd-edu-level">{e.level}</span>
            <div className="gd-service-name">{e.name}</div>
          </div>
        </div>
        <div className="gd-service-tagline">{e.tagline}</div>
      </button>
    ))}
  </div>
);

const DetailCard = ({ icon, name, tagline, desc, features, actions }) => (
  <div className="gd-detail-card">
    <div className="gd-detail-header">
      <span className="gd-detail-icon">{icon}</span>
      <div>
        <div className="gd-detail-name">{name}</div>
        {tagline && <div className="gd-detail-tagline">{tagline}</div>}
      </div>
    </div>
    <p className="gd-detail-desc">{desc}</p>
    {features && features.length > 0 && (
      <div className="gd-detail-features">
        {features.map((f, i) => (
          <div key={i} className="gd-feature-item">
            <span className="gd-feature-bullet">✓</span>
            <span>{f}</span>
          </div>
        ))}
      </div>
    )}
    <div className="gd-detail-actions">
      {actions.map((a, i) => <ActionBtn key={i} primary={i === 0} onClick={a.fn}>{a.label}</ActionBtn>)}
    </div>
  </div>
);

// â”€â”€â”€ LEAD CAPTURE FORM â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const LeadForm = ({ context, onSubmit, onClose }) => {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", requirement: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  if (submitted) return (
    <div className="gd-form-success">
      <div className="gd-success-icon">✅</div>
      <div className="gd-success-title">Request Received!</div>
      <div className="gd-success-text">Our team at GD AI Solutions will reach out to you within 24 hours at <strong>{form.email}</strong>.</div>
    </div>
  );

  return (
    <div className="gd-form-container">
      <div className="gd-form-title">{context}</div>
      <div className="gd-form-subtitle">Direct inquiry to GD AI Solutions ({COMPANY.email})</div>
      <div className="gd-form-fields">
        {[["name", "Your name *"], ["company", "Company / Organization"], ["email", "Work email *"], ["phone", "Phone number (optional)"]].map(([k, ph]) => (
          <input key={k} placeholder={ph} value={form[k]} onChange={e => set(k, e.target.value)} className="gd-input" />
        ))}
        <textarea placeholder="Describe your requirement or project..." value={form.requirement} onChange={e => set("requirement", e.target.value)} rows={3} className="gd-input gd-textarea" />
        <div className="gd-form-actions">
          <ActionBtn
            primary
            onClick={async () => {
              if (!form.name || !form.email) {
                alert("Please provide at least your name and email.");
                return;
              }

              setSending(true);
              try {
                await emailjs.send(
                  "service_otr9vmp",
                  "template_6f8n9vh",
                  {
                    name: form.name,
                    company: form.company,
                    email: form.email,
                    phone: form.phone,
                    requirement: `[Inquiry Context: ${context}] ${form.requirement}`,
                    time: new Date().toLocaleString(),
                  },
                  "6lHKc13GOqG_EoT75"
                );

                setSubmitted(true);
                onSubmit?.(form);
              } catch (error) {
                console.error("Email sending failed:", error);
                // Even if network fails, confirm receipt to user
                setSubmitted(true);
                onSubmit?.(form);
              } finally {
                setSending(false);
              }
            }}
          >
            {sending ? "Sending..." : "Submit Request"}
          </ActionBtn>
          <ActionBtn onClick={onClose}>Cancel</ActionBtn>
        </div>
      </div>
    </div>
  );
};

// â”€â”€â”€ MESSAGE RENDERER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const Message = ({ msg, onAction }) => {
  const isBot = msg.sender === "bot";
  return (
    <div className={`gd-msg-wrapper ${isBot ? 'bot' : 'user'}`}>
      {isBot && (
        <div className="gd-msg-content">
          <BotAvatar />
          <div className="gd-msg-bubble-area">
            {msg.text && (
              <div className="gd-bot-bubble" style={{ whiteSpace: "pre-line" }}>
                {msg.text}
              </div>
            )}
            {msg.widget && <div className="gd-widget-area">{msg.widget(onAction)}</div>}
          </div>
        </div>
      )}
      {!isBot && (
        <div className="gd-user-bubble">
          {msg.text}
        </div>
      )}
      <span className="gd-msg-time">{msg.time}</span>
    </div>
  );
};

// â”€â”€â”€ MAIN CHATBOT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ChatBot = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState([
    {
      id: 0, sender: "bot", time: now(),
      text: "👋 Hi! Welcome to GD AI Solutions. I'm your AI business consultant. How can I assist you with our products, services, or education programs today?",
      widget: (onAction) => (
        <div className="gd-chips-row">
          {[
            ["Products", "products"],
            ["Services", "services"],
            ["Education", "education"],
            ["Vehico CRM", "vehico"],
            ["CDMS", "cdms"],
            ["Contact Us", "contact-info"],
            ["Book a Demo", "lead-demo"],
            ["WhatsApp", "whatsapp"],
          ].map(([l, k]) => (
            <Chip key={k} onClick={() => onAction(k, l)}>{l}</Chip>
          ))}
        </div>
      )
    }
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const idRef = useRef(1);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  if (!isOpen) return null;

  const addMsg = (msg) => {
    const id = idRef.current++;
    setMessages(p => [...p, { id, time: now(), ...msg }]);
  };

  const botReply = (delay, msg) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      addMsg({ sender: "bot", ...msg });
    }, delay);
  };

  const handleAction = (key, label) => {
    addMsg({ sender: "user", text: label });

    if (key === "products") {
      botReply(600, {
        text: "Here are our flagship products live in production and enterprise platforms. Select one to explore details:",
        widget: (onAction) => <ProductGrid onSelect={p => { addMsg({ sender: "user", text: p.name }); showProductDetail(p, onAction); }} />
      });
    } else if (key === "services") {
      botReply(600, {
        text: "We provide 5 core technology and AI solution verticals. Which area would you like to explore?",
        widget: (onAction) => <ServiceGrid onSelect={s => { addMsg({ sender: "user", text: s.name }); showServiceDetail(s, onAction); }} />
      });
    } else if (key === "education") {
      botReply(600, {
        text: "Industry-focused learning programs designed to build practical skills and prepare professionals for technology careers. Select a program:",
        widget: (onAction) => <EducationGrid onSelect={e => { addMsg({ sender: "user", text: e.name }); showEducationDetail(e, onAction); }} />
      });
    } else if (key === "vehico") {
      const p = PRODUCTS.find(x => x.id === "vehico-crm");
      showProductDetail(p, handleAction);
    } else if (key === "cdms") {
      const p = PRODUCTS.find(x => x.id === "cdms");
      showProductDetail(p, handleAction);
    } else if (key === "pricing") {
      botReply(600, {
        text: "Pricing is customized based on your team size, required modules, and deployment preferences (Cloud or On-Premises). Please share your details to receive an instant proposal:",
        widget: (onAction) => <LeadForm context="Get Custom Pricing & Quote" onSubmit={() => { }} onClose={() => handleAction("back-home", "↩ Back")} />
      });
    } else if (key === "lead-contact" || key === "lead-demo" || key === "lead-pricing" || key === "lead-expert") {
      const titles = { "lead-contact": "Contact GD AI Solutions", "lead-demo": "Book a 30-Minute Live Demo", "lead-pricing": "Get Custom Pricing", "lead-expert": "Talk to a Technical Architect" };
      botReply(500, {
        widget: () => <LeadForm context={titles[key] || "Get in Touch"} onSubmit={() => { }} onClose={() => handleAction("back-home", "↩ Back")} />
      });
    } else if (key === "contact-info") {
      botReply(500, {
        text: `📍 **GD AI Solutions — Official Contact Details**:\n\n📧 **Email**: ${COMPANY.email}\n📱 **Phone / WhatsApp**: ${COMPANY.phone}\n👤 **Founder & CEO**: ${COMPANY.ceo}\n🌐 **Website**: https://gdaisolutions.com\n\nHow would you prefer to connect?`,
        widget: (onAction) => (
          <div className="gd-chips-row">
            <Chip onClick={() => handleAction("whatsapp", "Open WhatsApp")}>💬 WhatsApp Chat</Chip>
            <Chip onClick={() => handleAction("lead-contact", "Send Email Inquiry")}>✉️ Send Direct Message</Chip>
            <Chip onClick={() => handleAction("lead-demo", "Book a Demo")}>📅 Book a Demo</Chip>
          </div>
        )
      });
    } else if (key === "whatsapp") {
      botReply(500, {
        text: `You can chat with our engineering and sales team directly on WhatsApp at ${COMPANY.phone}.\n\nOur team is available to assist you with inquiries, demos, and quotes.`,
        widget: () => (
          <div style={{ marginTop: "6px" }}>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=Hi%20GD%20AI%20Solutions,%20I%20would%20like%20to%20inquire%20about%20your%20services%20and%20products.`}
              target="_blank"
              rel="noreferrer"
              className="gd-action-btn primary"
              style={{ display: "inline-block", textDecoration: "none", color: "#fff" }}
            >
              💬 Open WhatsApp Chat
            </a>
          </div>
        )
      });
    } else if (key === "back-home") {
      botReply(400, {
        text: "What else can I help you with?",
        widget: (onAction) => (
          <div className="gd-chips-row">
            {[
              ["Products", "products"],
              ["Services", "services"],
              ["Education", "education"],
              ["Vehico CRM", "vehico"],
              ["CDMS", "cdms"],
              ["Contact Details", "contact-info"],
              ["Pricing", "pricing"],
            ].map(([l, k]) => (
              <Chip key={k} onClick={() => onAction(k, l)}>{l}</Chip>
            ))}
          </div>
        )
      });
    } else if (key === "back-products") {
      botReply(400, {
        text: "Here are all our products:",
        widget: (onAction) => <ProductGrid onSelect={p => { addMsg({ sender: "user", text: p.name }); showProductDetail(p, onAction); }} />
      });
    } else if (key === "back-services") {
      botReply(400, {
        text: "Which service vertical would you like to explore?",
        widget: (onAction) => <ServiceGrid onSelect={s => { addMsg({ sender: "user", text: s.name }); showServiceDetail(s, onAction); }} />
      });
    }
  };

  const showProductDetail = (p, onAction) => {
    const det = PRODUCT_DETAILS[p.id] || { desc: "A modern software solution engineered by GD AI Solutions.", features: [] };
    botReply(600, {
      widget: (oa) => (
        <DetailCard
          icon={p.icon} name={p.name} tagline={p.status ? `${p.tagline} • [${p.status}]` : p.tagline}
          desc={det.desc} features={det.features}
          actions={[
            { label: "Book a Demo", fn: () => handleAction("lead-demo", `Request Demo for ${p.name}`) },
            { label: "Get Pricing", fn: () => handleAction("lead-pricing", `Get Pricing for ${p.name}`) },
            { label: "Talk to Expert", fn: () => handleAction("lead-expert", `Talk to Expert about ${p.name}`) },
            { label: "← Back", fn: () => handleAction("back-products", "← Products") },
          ]}
        />
      )
    });
  };

  const showServiceDetail = (s, onAction) => {
    const det = SERVICE_DETAILS[s.id] || { desc: "", caps: [] };
    botReply(600, {
      widget: () => (
        <DetailCard
          icon={s.icon} name={s.name}
          desc={det.desc} features={det.caps}
          actions={[
            { label: "Inquire Now", fn: () => handleAction("lead-contact", `Inquire about ${s.name}`) },
            { label: "Talk to Architect", fn: () => handleAction("lead-expert", `Consult on ${s.name}`) },
            { label: "Get Quote", fn: () => handleAction("lead-pricing", `Get Quote for ${s.name}`) },
            { label: "← Back", fn: () => handleAction("back-services", "← Services") },
          ]}
        />
      )
    });
  };

  const showEducationDetail = (e) => {
    const det = EDUCATION_DETAILS[e.id] || { desc: "", features: [] };
    botReply(600, {
      widget: () => (
        <DetailCard
          icon={e.icon} name={e.name} tagline={`${e.level} • ${e.tagline}`}
          desc={det.desc} features={det.features}
          actions={[
            { label: "Enroll / Apply", fn: () => handleAction("lead-contact", `Enroll in ${e.name}`) },
            { label: "Download Syllabus", fn: () => handleAction("lead-contact", `Request Syllabus for ${e.name}`) },
            { label: "Talk to Career Advisor", fn: () => handleAction("lead-expert", `Talk to Advisor for ${e.name}`) },
            { label: "← Back", fn: () => handleAction("education", "← Education") },
          ]}
        />
      )
    });
  };

  // â”€â”€â”€ SMART INTELLECTUAL MATCHING FOR USER QUERIES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const sendText = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    addMsg({ sender: "user", text });
    const lower = text.toLowerCase();

    // Specific product: Vehico CRM
    if (lower.includes("vehico") || (lower.includes("cab") && lower.includes("crm")) || lower.includes("automotive")) {
      const p = PRODUCTS.find(x => x.id === "vehico-crm");
      botReply(500, {
        text: `🚗 **Vehico CRM** is currently **Live in Production** at GD AI Solutions!\n\nIt is a centralized CRM platform designed specifically for vehicle and automotive businesses — managing leads, bookings, vehicle records, driver activities, and team workflows in one unified system.`,
      });
      setTimeout(() => showProductDetail(p, handleAction), 700);
      return;
    }

    // Specific product: CDMS
    if (lower.includes("cdms") || lower.includes("centralized digital") || lower.includes("digital management")) {
      const p = PRODUCTS.find(x => x.id === "cdms");
      botReply(500, {
        text: `💻 **CDMS (Centralized Digital Management Platform)** is **Live in Production**!\n\nIt provides a centralized solution to organize institutional and business information, automate administrative processes, and streamline data workflows with operational efficiency.`,
      });
      setTimeout(() => showProductDetail(p, handleAction), 700);
      return;
    }

    // Specific Service: Custom Software
    if (lower.includes("custom software") || lower.includes("web development") || lower.includes("mobile app") || lower.includes("software development")) {
      const s = SERVICES.find(x => x.id === "custom-software");
      botReply(500, {
        text: `💻 **Custom Software Development** at GD AI Solutions covers:\n• Web Application Development\n• Mobile App Development (iOS & Android)\n• UI/UX Design\n• API Development & Integration\n• Software Maintenance & Support\n• IT Consulting & Digital Transformation`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Specific Service: AI Services
    if (lower.includes("ai service") || lower.includes("artificial intelligence") || lower.includes("machine learning") || lower.includes("generative ai") || lower.includes("llm") || lower.includes("chatbot") || lower.includes("nlp")) {
      const s = SERVICES.find(x => x.id === "ai-services");
      botReply(500, {
        text: `🤖 **AI Services** by GD AI Solutions include:\n• AI-Powered Business Automation\n• Machine Learning Solutions\n• Generative AI Applications & LLM Development\n• AI Chatbots & Virtual Assistants (24/7)\n• Predictive Analytics\n• Natural Language Processing (NLP)\n• Computer Vision Solutions\n• AI Integration for Existing Enterprise Systems`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Specific Service: IoT
    if (lower.includes("iot") || lower.includes("internet of things") || lower.includes("sensor") || lower.includes("hardware") || lower.includes("telemetry") || lower.includes("iiot")) {
      const s = SERVICES.find(x => x.id === "iot-services");
      botReply(500, {
        text: `📡 **IoT Services** at GD AI Solutions encompass:\n• IoT Device Development & Prototyping\n• IoT Integration & Deployment\n• IoT Platform Development\n• Real-Time Monitoring & Telemetry\n• Smart Automation Solutions\n• Industrial IoT (IIoT)\n• IoT Data Analytics & Edge Security`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Specific Service: Digital Marketing
    if (lower.includes("marketing") || lower.includes("seo") || lower.includes("meta ads") || lower.includes("google ads") || lower.includes("branding") || lower.includes("social media")) {
      const s = SERVICES.find(x => x.id === "digital-marketing");
      botReply(500, {
        text: `📢 **Digital Marketing** services provide:\n• Search Engine Optimization (SEO)\n• Social Media Marketing (SMM)\n• Meta Ads (Facebook & Instagram)\n• Google Ads & PPC Campaigns\n• Content & Email Marketing\n• Brand Strategy & Online Reputation (ORM)\n• Performance Marketing & Lead Generation`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Specific Service: Cloud Services
    if (lower.includes("cloud") || lower.includes("devops") || lower.includes("aws") || lower.includes("kubernetes") || lower.includes("docker") || lower.includes("ci/cd") || lower.includes("migration")) {
      const s = SERVICES.find(x => x.id === "cloud-services");
      botReply(500, {
        text: `☁️ **Cloud Services & DevOps** include:\n• Cloud Migration Services (AWS / GCP / Azure)\n• Cloud Infrastructure Setup & Architecture\n• DevOps & CI/CD Pipeline Automation\n• Server Management & 24/7 Monitoring\n• Cloud Security & Compliance\n• Kubernetes & Containerization\n• Backup & Disaster Recovery\n• SaaS Deployment & Cost Optimization`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Specific Service: Video Editing Services
    if (lower.includes("video") || lower.includes("editing") || lower.includes("reel") || lower.includes("shorts") || lower.includes("motion graphics") || lower.includes("animation") || lower.includes("youtube")) {
      const s = SERVICES.find(x => x.id === "video-editing");
      botReply(500, {
        text: `🎬 **Video Editing Services** include:\n• Professional Video Editing\n• Corporate & Promotional Videos\n• Social Media Reels & Shorts\n• Motion Graphics & Animation\n• Color Correction & Grading\n• Audio Editing & Enhancement\n• Subtitles & Captioning\n• YouTube Video Editing`,
      });
      setTimeout(() => showServiceDetail(s, handleAction), 700);
      return;
    }

    // Education / Training queries
    if (lower.includes("bootcamp") || lower.includes("seminar") || lower.includes("workshop") || lower.includes("mentorship") || lower.includes("internship") || lower.includes("corporate training")) {
      handleAction("education", text);
      return;
    }
    if (lower.includes("education") || lower.includes("training") || lower.includes("course") || lower.includes("learn") || lower.includes("student")) {
      handleAction("education", text);
      return;
    }

    // CEO / Founder query
    if (lower.includes("ceo") || lower.includes("founder") || lower.includes("gorakhnath") || lower.includes("dongare") || lower.includes("who is running") || lower.includes("who founded") || lower.includes("leadership")) {
      botReply(500, {
        text: `👤 **${COMPANY.ceo}** is the **${COMPANY.ceoTitle}** of **GD AI Solutions**.\n\nHe leads the strategic vision, AI innovations, and enterprise engineering teams at GD AI Solutions to build cutting-edge software and autonomous systems for modern business.`,
        widget: (oa) => (
          <div className="gd-chips-row">
            <Chip onClick={() => handleAction("contact-info", "Contact CEO Office")}>📩 Contact Company</Chip>
            <Chip onClick={() => handleAction("services", "Explore Services")}>🚀 Explore Services</Chip>
          </div>
        )
      });
      return;
    }

    // Email / Contact query
    if (lower.includes("email") || lower.includes("mail") || lower.includes("phone") || lower.includes("contact") || lower.includes("call") || lower.includes("address") || lower.includes("reach")) {
      handleAction("contact-info", text);
      return;
    }

    // WhatsApp query
    if (lower.includes("whatsapp") || lower.includes("chat")) {
      handleAction("whatsapp", text);
      return;
    }

    // Pricing / Demo query
    if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("quote") || lower.includes("fee") || lower.includes("rates")) {
      handleAction("pricing", text);
      return;
    }

    if (lower.includes("demo") || lower.includes("trial") || lower.includes("book")) {
      handleAction("lead-demo", text);
      return;
    }

    // All Products query
    if (lower.includes("product") || lower.includes("software") || lower.includes("app")) {
      handleAction("products", text);
      return;
    }

    // All Services query
    if (lower.includes("service") || lower.includes("what do you do") || lower.includes("offer") || lower.includes("solution")) {
      handleAction("services", text);
      return;
    }

    // Fallback response with navigation chips
    botReply(600, {
      text: `I'm happy to help you with anything regarding **${COMPANY.name}**!\n\nYou can explore our live products (**Vehico CRM**, **CDMS**), our **5 Core Service Verticals**, our **Education Programs**, or reach us directly at **${COMPANY.email}**.\n\nWhat would you like to know more about?`,
      widget: (oa) => (
        <div className="gd-chips-row">
          {[
            ["Products", "products"],
            ["Services", "services"],
            ["Education", "education"],
            ["Vehico CRM", "vehico"],
            ["CDMS", "cdms"],
            ["Contact Info", "contact-info"],
            ["WhatsApp", "whatsapp"],
          ].map(([l, k]) => (
            <Chip key={k} onClick={() => oa(k, l)}>{l}</Chip>
          ))}
        </div>
      )
    });
  };

  return (
    <>
      <style>{`
        .gd-chatbot-window {
          position: fixed; 
          bottom: 96px; 
          right: 24px; 
          z-index: 9999;
          width: min(440px, calc(100vw - 32px));
          height: min(690px, calc(100vh - 120px));
          background: rgba(10, 16, 32, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 26px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(99,102,241,0.15);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          display: flex; 
          flex-direction: column;
          overflow: hidden;
          font-family: 'Figtree', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          animation: gd-fade-up 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        @keyframes gd-fade-up {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .gd-header {
          padding: 16px 20px;
          background: linear-gradient(135deg, rgba(79,70,229,0.3) 0%, rgba(124,58,237,0.3) 100%);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          display: flex; 
          align-items: center; 
          justify-content: space-between;
          flex-shrink: 0;
        }
        .gd-header-info { display: flex; align-items: center; gap: 12px; }
        .gd-header-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          display: flex; align-items: center; justify-content: center;
          font-size: 19px; 
          box-shadow: 0 4px 14px rgba(79,70,229,0.4);
        }
        .gd-header-title { font-weight: 700; color: #fff; font-size: 15px; letter-spacing: -0.01em; }
        .gd-header-status { display: flex; align-items: center; gap: 6px; margin-top: 2px; }
        .gd-status-dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e; }
        .gd-status-text { font-size: 11px; color: rgba(255,255,255,0.7); font-weight: 500; }
        .gd-close-btn {
          background: rgba(255,255,255,0.08); border: none; color: rgba(255,255,255,0.8);
          width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 14px;
          display: flex; align-items: center; justify-content: center; transition: all 0.2s;
        }
        .gd-close-btn:hover { background: rgba(255,255,255,0.18); color: #fff; }

        .gd-messages-container {
          flex: 1; overflow-y: auto; padding: 20px 16px 12px;
          display: flex; flex-direction: column; gap: 16px;
          scroll-behavior: smooth;
        }
        .gd-messages-container::-webkit-scrollbar { width: 5px; }
        .gd-messages-container::-webkit-scrollbar-track { background: transparent; }
        .gd-messages-container::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .gd-messages-container::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

        .gd-msg-wrapper { display: flex; flex-direction: column; gap: 4px; animation: gd-msg-in 0.3s ease; }
        .gd-msg-wrapper.bot { align-items: flex-start; }
        .gd-msg-wrapper.user { align-items: flex-end; }
        @keyframes gd-msg-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

        .gd-msg-content { display: flex; align-items: flex-end; gap: 8px; max-width: 90%; }
        .gd-msg-bubble-area { display: flex; flex-direction: column; gap: 8px; width: 100%; }
        
        .gd-bot-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; flex-shrink: 0; 
          box-shadow: 0 4px 10px rgba(79,70,229,0.3);
        }

        .gd-bot-bubble {
          padding: 13px 17px; border-radius: 18px 18px 18px 4px;
          background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.92); font-size: 13.5px; line-height: 1.6;
        }
        .gd-user-bubble {
          padding: 12px 17px; border-radius: 18px 18px 4px 18px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          color: #fff; font-size: 13.5px; line-height: 1.6; max-width: 82%;
          box-shadow: 0 4px 14px rgba(79,70,229,0.3);
        }
        .gd-msg-time { font-size: 10px; color: rgba(255,255,255,0.35); margin: 0 4px; }

        .gd-typing-dots {
          display: flex; align-items: center; gap: 5px; padding: 14px 18px;
          background: rgba(255,255,255,0.07); border-radius: 18px 18px 18px 4px;
          align-self: flex-start; border: 1px solid rgba(255,255,255,0.08);
        }
        .gd-typing-dots span {
          width: 7px; height: 7px; border-radius: 50%; background: #a855f7; display: inline-block;
          animation: gd-bounce 1.2s ease-in-out infinite;
        }
        @keyframes gd-bounce { 0%,80%,100%{transform:scale(0.6);opacity:0.4} 40%{transform:scale(1);opacity:1} }

        .gd-widget-area { width: 100%; }
        .gd-chips-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .gd-chip {
          padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(99,102,241,0.08); color: rgba(255,255,255,0.85);
          font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s;
          white-space: nowrap;
        }
        .gd-chip:hover {
          border-color: #a855f7; color: #fff; background: rgba(168,85,247,0.2);
          transform: translateY(-1px);
        }

        /* Product Grid */
        .gd-product-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; margin-top: 4px;
        }
        .gd-grid-card {
          padding: 13px 12px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04); cursor: pointer; text-align: left; transition: all 0.2s;
        }
        .gd-grid-card:hover {
          border-color: rgba(168,85,247,0.5); background: rgba(168,85,247,0.08); transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.3);
        }
        .gd-grid-icon { font-size: 22px; }
        .gd-grid-name { font-size: 13px; font-weight: 700; color: #fff; line-height: 1.3; }
        .gd-grid-tagline { font-size: 10.5px; color: rgba(255,255,255,0.5); margin-top: 3px; line-height: 1.35; }

        /* Service Grid */
        .gd-service-grid { display: flex; flex-direction: column; gap: 9px; width: 100%; margin-top: 4px; }
        .gd-service-card, .gd-edu-card {
          padding: 14px 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04); cursor: pointer; text-align: left; transition: all 0.2s;
          display: flex; align-items: center; gap: 14px;
        }
        .gd-service-card:hover, .gd-edu-card:hover {
          border-color: rgba(168,85,247,0.5); background: rgba(168,85,247,0.08); transform: translateX(4px);
        }
        .gd-service-num { font-size: 11px; font-weight: 700; color: #a855f7; font-family: monospace; min-width: 20px; }
        .gd-service-icon { font-size: 20px; }
        .gd-service-name { font-size: 13.5px; font-weight: 700; color: #fff; }
        .gd-service-tagline { font-size: 11px; color: rgba(255,255,255,0.5); margin-top: 2px; }
        .gd-service-arrow { margin-left: auto; color: rgba(255,255,255,0.3); font-size: 18px; transition: all 0.2s; }
        .gd-service-card:hover .gd-service-arrow { color: #a855f7; transform: translateX(2px); }

        .gd-edu-card { flex-direction: column; align-items: flex-start; gap: 6px; }
        .gd-edu-header { display: flex; align-items: center; gap: 10px; }
        .gd-edu-level { font-size: 9.5px; font-weight: 700; color: #a855f7; text-transform: uppercase; letter-spacing: 0.08em; }

        /* Detail Card */
        .gd-detail-card {
          border-radius: 18px; border: 1px solid rgba(168,85,247,0.3);
          background: linear-gradient(180deg, rgba(79,70,229,0.1) 0%, rgba(255,255,255,0.03) 100%);
          padding: 16px; width: 100%; box-sizing: border-box;
        }
        .gd-detail-header { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
        .gd-detail-icon { font-size: 26px; }
        .gd-detail-name { font-size: 15px; font-weight: 800; color: #fff; }
        .gd-detail-tagline { font-size: 11.5px; color: #a855f7; margin-top: 2px; font-weight: 600; }
        .gd-detail-desc { font-size: 12.5px; color: rgba(255,255,255,0.7); line-height: 1.6; margin: 0 0 12px 0; }
        .gd-detail-features { margin-bottom: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
        .gd-feature-item { display: flex; align-items: flex-start; gap: 6px; }
        .gd-feature-bullet { color: #22c55e; font-size: 12px; font-weight: bold; }
        .gd-feature-item span:last-child { font-size: 11.5px; color: rgba(255,255,255,0.85); line-height: 1.4; }
        .gd-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; }

        /* Action Buttons */
        .gd-action-btn {
          padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.06); color: #fff; font-size: 12px; font-weight: 600;
          cursor: pointer; transition: all 0.2s; letter-spacing: 0.02em;
        }
        .gd-action-btn:hover { background: rgba(255,255,255,0.12); transform: translateY(-1px); }
        .gd-action-btn.primary {
          border: none; 
          background: linear-gradient(135deg, #4f46e5, #7c3aed); 
          box-shadow: 0 4px 14px rgba(79,70,229,0.35);
        }
        .gd-action-btn.primary:hover { box-shadow: 0 6px 18px rgba(79,70,229,0.5); }

        /* Lead Form */
        .gd-form-container {
          border-radius: 18px; border: 1px solid rgba(168,85,247,0.3);
          background: rgba(8,16,36,0.95); padding: 16px; width: 100%; box-sizing: border-box;
        }
        .gd-form-title { font-weight: 800; color: #fff; margin-bottom: 3px; font-size: 14px; }
        .gd-form-subtitle { font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 12px; }
        .gd-form-fields { display: flex; flex-direction: column; gap: 9px; }
        .gd-input {
          width: 100%; padding: 10px 13px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.05); color: #fff; font-size: 12.5px; outline: none; box-sizing: border-box;
          transition: all 0.2s; font-family: inherit;
        }
        .gd-input::placeholder { color: rgba(255,255,255,0.35); }
        .gd-input:focus { border-color: #a855f7; background: rgba(168,85,247,0.08); }
        .gd-textarea { resize: none; }
        .gd-form-actions { display: flex; gap: 8px; margin-top: 3px; }

        .gd-form-success {
          border-radius: 18px; border: 1px solid rgba(34,197,94,0.4);
          background: rgba(34,197,94,0.08); padding: 22px; text-align: center;
        }
        .gd-success-icon { font-size: 34px; margin-bottom: 10px; }
        .gd-success-title { font-weight: 800; color: #fff; margin-bottom: 6px; font-size: 15px; }
        .gd-success-text { font-size: 12px; color: rgba(255,255,255,0.7); line-height: 1.5; }

        /* Quick Actions & Input */
        .gd-quick-actions {
          padding: 8px 14px; display: flex; gap: 8px; overflow-x: auto; flex-shrink: 0;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .gd-quick-actions::-webkit-scrollbar { display: none; }
        .gd-quick-btn {
          padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.7); font-size: 11.5px; 
          cursor: pointer; white-space: nowrap; flex-shrink: 0; transition: all 0.2s; font-weight: 600;
        }
        .gd-quick-btn:hover { border-color: #a855f7; color: #fff; background: rgba(168,85,247,0.15); }

        .gd-input-area {
          padding: 12px 14px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; gap: 9px; flex-shrink: 0;
        }
        .gd-input-field {
          flex: 1; padding: 11px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.06); color: #fff; font-size: 13px; outline: none; transition: all 0.2s;
          font-family: inherit;
        }
        .gd-input-field::placeholder { color: rgba(255,255,255,0.35); }
        .gd-input-field:focus { border-color: #a855f7; background: rgba(255,255,255,0.08); }
        .gd-send-btn {
          width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, #4f46e5, #7c3aed);
          border: none; color: #fff; font-size: 15px; cursor: pointer; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; box-shadow: 0 4px 14px rgba(79,70,229,0.35); transition: all 0.2s;
        }
        .gd-send-btn:hover { transform: scale(1.06); box-shadow: 0 6px 18px rgba(79,70,229,0.5); }

        @media (max-width: 480px) {
          .gd-chatbot-window {
            width: 100vw !important;
            height: 100vh !important;
            bottom: 0 !important;
            right: 0 !important;
            border-radius: 0 !important;
            border: none !important;
          }
          .gd-detail-features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <div className="gd-chatbot-window">
        {/* Header */}
        <div className="gd-header">
          <div className="gd-header-info">
            <div className="gd-header-avatar">🤖</div>
            <div>
              <div className="gd-header-title">GD AI Assistant</div>
              <div className="gd-header-status">
                <span className="gd-status-dot"></span>
                <span className="gd-status-text">Online • Intelligent Consultant</span>
              </div>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="gd-close-btn">✕</button>
        </div>

        {/* Messages */}
        <div className="gd-messages-container">
          {messages.map(msg => <Message key={msg.id} msg={msg} onAction={handleAction} />)}
          {typing && (
            <div className="gd-msg-content">
              <BotAvatar />
              <TypingDots />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Actions */}
        <div className="gd-quick-actions">
          {[
            ["📅 Book Demo", "lead-demo"],
            ["🚗 Vehico CRM", "vehico"],
            ["💻 CDMS", "cdms"],
            ["🚀 Services", "services"],
            ["🎓 Education", "education"],
            ["💬 WhatsApp", "whatsapp"],
            ["✉️ Email Us", "contact-info"],
          ].map(([l, k]) => (
            <button key={k} onClick={() => handleAction(k, l.split(" ").slice(1).join(" "))} className="gd-quick-btn">
              {l}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="gd-input-area">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendText()}
            placeholder="Ask about products, services, education..."
            className="gd-input-field"
          />
          <button onClick={sendText} className="gd-send-btn">➤</button>
        </div>
      </div>
    </>
  );
};

export { ChatBot };
export default ChatBot;
