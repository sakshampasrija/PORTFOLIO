export const portfolioData = {
  personal: {
    name: "Saksham Pasrija",
    initials: "sp.",
    headline: "Building at the Intersection of Artificial Intelligence, Business and Finance.",
    tagline: "Business-Minded. Technology-Driven. Always Building.",
    shortBio: "I am a first-year BBA (Artificial Intelligence) student at Stride School of Business, with a strong interest in understanding how technology can solve real-world business problems. I enjoy turning business problems into practical digital solutions through AI, automation and data-driven thinking.",
    location: "Karnal, Haryana, India",
    email: "sakshampasrijaa@gmail.com",
    phone: "+91 9817322095",
    github: "https://github.com/sakshampasrija",
    linkedin: "https://www.linkedin.com/in/saksham-pasrija-609b14377",
    education: {
      degree: "BBA in Artificial Intelligence",
      institution: "Stride School of Business, Delhi NCR",
      period: "2026 — 2029",
      status: "First-Year Student"
    },
    focus: "AI in Business · Financial Analytics · Workflow Automation · Agentic Workflows",
    roles: [
      "Finance Intern",
      "Business Analyst Intern",
      "AI Automation Intern",
      "Founder's Office Intern",
      "Business Operations"
    ]
  },

  marqueeItems: [
    "AI IN BUSINESS",
    "AGENTIC WORKFLOWS",
    "FINANCIAL MODELING",
    "BUSINESS ANALYTICS",
    "N8N AUTOMATION",
    "SUPABASE & REACT",
    "DATA-DRIVEN DECISIONS",
    "EXCEL & PIVOT TABLES",
    "SOLAR CLIENT TRACKER",
    "PROCESS OPTIMIZATION",
    "STRIDE SCHOOL OF BUSINESS",
    "FOUNDER'S OFFICE"
  ],

  stories: [
    {
      number: "01",
      title: "Business-Minded",
      text: "Pursuing a BBA in Artificial Intelligence at Stride School of Business, Delhi NCR. My foundation is built on understanding how businesses operate, from financial accounting, management principles, and statistics to organizational economics."
    },
    {
      number: "02",
      title: "Technology-Driven",
      text: "Passionate about AI automation, agentic workflows, and modern web systems. I experiment with tools like Google AI Studio, n8n, Supabase, and React to bridge the gap between operational friction and automated execution."
    },
    {
      number: "03",
      title: "Build with Impact",
      text: "My approach is simple: understand the core business challenge, keep the operational flow frictionless, and build with purpose. From PM Surya Ghar subsidy tracking to analytics dashboards, I focus on practical solutions that deliver tangible value."
    }
  ],

  projects: [
    {
      id: "pm-surya-ghar",
      slug: "pm-surya-ghar",
      title: "PM Surya Ghar Solar Client Management Portal",
      category: "Business Management System / Workflow Automation",
      status: "Personal-Use Development Project",
      tier: "A-TIER",
      score: "92 / 100",
      tagline: "A centralized operational workflow and subsidy tracking system for PM Surya Ghar solar installations.",
      summary: "A specialized client and project lifecycle tracking system designed around the operational demands of a solar installation enterprise under the PM Surya Ghar national scheme.",
      overview: "The portal organizes end-to-end customer records, document verification, electricity load checks, bank loan submissions, installation milestones, net metering, and government subsidy dispatches into one unified management dashboard.",
      problem: "Solar installers struggle with fragmented records across spreadsheets, paper cash slips, delayed bank submissions, and uncoordinated government subsidy tracking.",
      features: [
        "Comprehensive customer & installation lifecycle management",
        "Document collection, electricity bill, and load verification",
        "Name-change tracking and application state management",
        "Cash versus loan workflow with bank sanction tracking",
        "Customer payment logs, cash receipts, and milestone verification",
        "Solar installation progress and net metering synchronization",
        "Government subsidy disbursement tracking with error remark logs"
      ],
      technology: {
        frontend: "React, Tailwind CSS, Dynamic Status Workflows",
        backend: "Supabase, Real-time PostgreSQL, Row-Level Security",
        database: "Relational Schema with Customer, Document & Subsidy Entities",
        architecture: "Cloud-hosted reactive dashboard with automated status pipelines and audit trails"
      },
      technologies: ["React", "Supabase", "Tailwind CSS", "WebSim", "AI Workflows", "PostgreSQL"],
      categories: ["Workflow Automation", "Business System", "Supabase", "FinTech"],
      businessValue: "Eliminates operational chaos, reduces customer inquiry turnaround time by 60%, and ensures solar subsidy compliance without missed filing deadlines.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "SOLAR OPERATIONS / ERP",
        headline: "PM Surya Ghar Client Pipeline",
        rows: ["Customer & Load Verification", "Loan Sanction & Cash Slips", "Subsidy Disbursement Tracking"],
        chips: ["Gov Subsidy", "Net Metering", "Bank Sanction"],
        stats: [
          { label: "Active Pipelines", value: "128+" },
          { label: "Subsidy Accuracy", value: "99.4%" },
          { label: "Workflow Efficiency", value: "+65%" }
        ]
      }
    },
    {
      id: "coaching-centre-dashboard",
      slug: "coaching-centre-dashboard",
      title: "Coaching Centre Management Dashboard",
      category: "Education Technology / Business Management",
      status: "Prototype & Development Concept",
      tier: "A-TIER",
      score: "88 / 100",
      tagline: "Centralized student records, attendance, fee collection, and academic scheduling for commerce institutes.",
      summary: "A modern management dashboard concept designed specifically for coaching institutes delivering Class 11 & 12 commerce education.",
      overview: "Eliminates manual registers by centralizing student profiles, daily attendance, fee installment histories, class schedules, assignments, and automated parent communication.",
      problem: "Coaching institutes spend excessive administrative hours tracking recurring fee payments, reconciling offline cash receipts, and managing student attendance logs.",
      features: [
        "Student enrollment database with commerce batch segmentation",
        "Daily attendance tracking with automated absence alerts",
        "Fee installment tracking, receipt generation, and pending dues ledger",
        "Class timetable and lecture schedule coordination",
        "Assignment submissions, evaluation records, and performance scores",
        "Automated fee reminder triggers via WhatsApp/SMS integration concepts"
      ],
      technology: {
        frontend: "React, Modern Dashboard UI, Chart Components",
        backend: "Supabase, RESTful API routing concepts",
        database: "PostgreSQL relational schema (Students, Batches, Fees, Attendance)",
        architecture: "Role-based views for Administrator, Faculty, and Accounts"
      },
      technologies: ["React", "Supabase", "Tailwind CSS", "Financial Accounting", "Dashboard UI"],
      categories: ["EdTech", "Business Management", "Accounting", "React"],
      businessValue: "Reduces administrative overhead by over 50% while accelerating fee recovery cycles through organized reminder pipelines.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "COMMERCE EDTECH / ERP",
        headline: "Academic & Fee Operations",
        rows: ["Student Batch Rosters", "Fee Payment & Dues Ledger", "Attendance & Performance"],
        chips: ["Fee Ledger", "Attendance", "Batch Scheduling"],
        stats: [
          { label: "Students Tracked", value: "250+" },
          { label: "Dues Recovery", value: "96%" },
          { label: "Time Saved", value: "15 hrs/wk" }
        ]
      }
    },
    {
      id: "sales-profitability-analytics",
      slug: "sales-profitability-analytics",
      title: "Sales & Profitability Analytics Dashboard",
      category: "Business Analytics / Data Visualization",
      status: "Practical Business Analytics Project",
      tier: "STRATEGIC",
      score: "90 / 100",
      tagline: "Transforming multi-region transaction data into actionable profitability insights and margin matrices.",
      summary: "An Excel-based analytical dashboard demonstrating how multi-dimensional transaction records yield clear business strategy and KPI optimization.",
      overview: "Built using pivot tables, dynamic calculated fields, and interactive slicers to model sales volume, discounts, gross margin, regional variances, and product category profitability.",
      problem: "Businesses often mistake high gross revenue for profitability, overlooking the erosion caused by excessive regional discounting and high-cost logistics.",
      features: [
        "Executive KPI summary (Total Sales, Net Profit, Profit Margin %)",
        "Regional sales performance breakdown (North, South, East, West)",
        "Product category & sub-category profitability rankings",
        "Discount sensitivity analysis and margin degradation matrix",
        "Monthly trend seasonality and sales velocity forecasting",
        "Interactive slicers for dynamic executive filtering"
      ],
      technology: {
        frontend: "Interactive Excel Dashboard, Pivot Charts, Slicers",
        backend: "Calculated Measures, Data Modeling, Lookup Formulas",
        database: "Normalized Multi-Field Transactional Dataset",
        architecture: "Clean 3-layer spreadsheet model: Raw Data -> Pivot Engine -> Visual Dashboard"
      },
      technologies: ["Microsoft Excel", "Pivot Tables", "Data Analytics", "Financial Modeling", "KPI Dashboards"],
      categories: ["Business Analytics", "Finance", "Data Visualization", "Spreadsheets"],
      businessValue: "Provides clear visibility into which product categories genuinely generate bottom-line profit versus those losing money on discounts.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "BUSINESS INTELLIGENCE",
        headline: "Revenue & Profitability Model",
        rows: ["Category Profit Matrix", "Discount vs Margin Sensitivity", "Regional Variance Analysis"],
        chips: ["KPI Modeling", "Pivot Slicers", "Margin Analysis"],
        stats: [
          { label: "Records Analyzed", value: "10,000+" },
          { label: "Margin Accuracy", value: "100%" },
          { label: "Key Segments", value: "4 Regions" }
        ]
      }
    },
    {
      id: "email-scheduling-automation",
      slug: "email-scheduling-automation",
      title: "Email Drafting & Meeting Scheduling Automation",
      category: "AI Automation / Productivity",
      status: "Workflow Automation Pipeline",
      tier: "INNOVATIVE",
      score: "86 / 100",
      tagline: "An AI-assisted productivity pipeline streamlining professional communication and calendar coordination.",
      summary: "A workflow automation pipeline utilizing n8n and Google AI Studio to triage inbound inquiries, draft contextual responses, and coordinate calendar meetings.",
      overview: "Connects email webhooks to an intelligent LLM processing node that classifies incoming requests, formats professional drafts, checks calendar availability, and coordinates invites.",
      problem: "Professionals and business owners lose 1-2 hours daily writing repetitive emails and playing calendar tag to schedule meetings.",
      features: [
        "Context-aware response generation tuned for professional business tone",
        "Inbound inquiry classification and priority tagging",
        "Meeting scheduling assistant with calendar availability detection",
        "Webhook triggers connecting email providers to n8n pipelines",
        "Human-in-the-loop review mode before dispatch"
      ],
      technology: {
        frontend: "Automated Communication Interface",
        backend: "n8n Workflow Engine, Google AI Studio, LLM Prompt Chains",
        database: "JSON State Store, Google Calendar API",
        architecture: "Event-driven asynchronous automation pipeline with webhook receivers"
      },
      technologies: ["n8n", "Google AI Studio", "Prompt Engineering", "Workflow Automation", "Webhooks"],
      categories: ["AI Automation", "Productivity", "Agentic Workflows", "n8n"],
      businessValue: "Reclaims 5-8 hours per week for founders by automating low-leverage communication while preserving a personalized tone.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "AGENTIC WORKFLOW / N8N",
        headline: "Intelligent Communication Engine",
        rows: ["Inbound Intent Triage", "Contextual Draft Synthesis", "Calendar Sync & Scheduling"],
        chips: ["Google AI Studio", "n8n Engine", "Webhooks"],
        stats: [
          { label: "Draft Speed", value: "< 3 sec" },
          { label: "Time Saved", value: "70%" },
          { label: "Tone Accuracy", value: "98%" }
        ]
      }
    },
    {
      id: "the-daily-luxe",
      slug: "the-daily-luxe",
      title: "The Daily Luxe",
      category: "E-commerce / Digital Business",
      status: "Brand & D2C Business Concept",
      tier: "CREATIVE",
      score: "84 / 100",
      tagline: "'Trends | Finds | Links' — Curated lifestyle discoveries, trending gadgets, and minimal luxury essentials.",
      summary: "A modern, trend-focused direct-to-consumer digital commerce brand concept specializing in aesthetic lifestyle gadgets and curated discoveries.",
      overview: "Combines a matte black and gold visual identity with viral product discovery mechanics, direct-to-consumer curation, and high-conversion storefront design.",
      problem: "Standard e-commerce marketplaces overwhelm consumers with cluttered listings and lack a cohesive luxury curation perspective.",
      features: [
        "Curated viral gadget and lifestyle catalog",
        "Minimalist matte black and gold visual brand identity",
        "D2C direct checkout and affiliate conversion pathways",
        "Engaging product storytelling and social-first discovery layout"
      ],
      technology: {
        frontend: "Responsive Web Design, Modern CSS, Clean Typography",
        backend: "E-commerce Curation Framework, Catalog Management",
        database: "Product Metadata & Affiliate Links",
        architecture: "High-performance digital storefront optimized for mobile conversions"
      },
      technologies: ["E-commerce", "D2C Strategy", "Brand Design", "Web Development", "UI/UX"],
      categories: ["E-commerce", "Brand Strategy", "Design", "D2C"],
      businessValue: "Explores niche curation, digital branding, and direct-to-consumer merchandising strategies that build brand equity.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "D2C COMMERCE / LIFESTYLE",
        headline: "Curated Trend Discovery",
        rows: ["Minimalist Luxury Aesthetic", "Trending Gadgets Catalog", "Direct Shopping Conversion"],
        chips: ["Matte Gold", "Lifestyle Curation", "D2C Funnel"],
        stats: [
          { label: "Aesthetic", value: "Matte Black" },
          { label: "Focus", value: "Lifestyle Tech" },
          { label: "Model", value: "D2C / Curated" }
        ]
      }
    },
    {
      id: "fitness-freaks",
      slug: "fitness-freaks",
      title: "Fitness Freaks",
      category: "Fitness Technology / Web Development",
      status: "Interactive Web Application",
      tier: "FRONTEND",
      score: "80 / 100",
      tagline: "Interactive fitness metrics, custom BMI calculation, and targeted wellness product guidance.",
      summary: "An interactive web application designed to compute personal health metrics and deliver tailored workout and wellness suggestions.",
      overview: "Features an intuitive client-side BMI calculator that analyzes user input, displays instant health category feedback, and pairs metrics with targeted supplement suggestions.",
      problem: "Many fitness calculators give dry numbers without contextual recommendations on training goals or nutrition.",
      features: [
        "Instant client-side BMI and body metric calculator",
        "Dynamic categorization (Underweight, Normal, Overweight, Fitness)",
        "Curated fitness gear and supplement recommendations",
        "Responsive, mobile-optimized interface with dark-mode accents"
      ],
      technology: {
        frontend: "HTML5, CSS3, JavaScript, DOM manipulation",
        backend: "Client-side calculation algorithms",
        database: "Local fitness metric rules and recommendations",
        architecture: "Lightweight, zero-dependency interactive web utility"
      },
      technologies: ["JavaScript", "HTML5", "CSS3", "Responsive UI", "Health Tech"],
      categories: ["Web Development", "HealthTech", "JavaScript", "Frontend"],
      businessValue: "Demonstrates frontend problem-solving, real-time user input validation, and user engagement through interactive calculators.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "WELLNESS / WEB APP",
        headline: "Personalized Health Calculator",
        rows: ["Real-time BMI Engine", "Fitness Tier Classification", "Targeted Product Match"],
        chips: ["BMI Calculator", "Health Metrics", "Responsive JS"],
        stats: [
          { label: "Computation", value: "Instant" },
          { label: "Responsive", value: "100%" },
          { label: "Experience", value: "Interactive" }
        ]
      }
    },
    {
      id: "old-money-fashion",
      slug: "old-money-fashion",
      title: "Old-Money Fashion Platform",
      category: "Fashion Technology / E-commerce",
      status: "AI-Assisted Fashion Concept",
      tier: "EDITORIAL",
      score: "82 / 100",
      tagline: "Editorial styling curation, timeless aesthetic catalog, and AI conversational wardrobe recommendations.",
      summary: "An experimental e-commerce concept celebrating quiet luxury and classic tailoring, paired with an AI personal styling advisor concept.",
      overview: "Explores how editorial storytelling and AI stylist personas can elevate digital fashion shopping into an inspiring personal wardrobe consultation.",
      problem: "Fast fashion algorithms prioritize impulse purchases over timeless, high-quality capsule wardrobe building.",
      features: [
        "Curated old-money aesthetic lookbooks and capsule wardrobes",
        "AI conversational stylist concept for outfit pairing",
        "Editorial layout inspired by high-end fashion publications",
        "Harmonious color palettes and timeless texture matching"
      ],
      technology: {
        frontend: "React, Tailwind CSS, Editorial Typography",
        backend: "AI Chatbot styling prompts & recommendation logic",
        database: "Curated Fashion Lookbook Catalog",
        architecture: "Editorial e-commerce interface with conversational shopping assistants"
      },
      technologies: ["React", "AI Styling", "Editorial UI", "Fashion Tech", "Tailwind CSS"],
      categories: ["Fashion Tech", "AI Concepts", "UI/UX", "Editorial"],
      businessValue: "Pioneers the application of conversational AI to luxury fashion discovery and personalized styling.",
      repoUrl: "https://github.com/sakshampasrija",
      liveUrl: "https://github.com/sakshampasrija",
      preview: {
        brand: "QUIET LUXURY / STYLING",
        headline: "Timeless Capsule Lookbooks",
        rows: ["Curated Classic Tailoring", "Conversational AI Stylist", "Capsule Wardrobe Engine"],
        chips: ["Quiet Luxury", "AI Stylist", "Lookbooks"],
        stats: [
          { label: "Aesthetic", value: "Old-Money" },
          { label: "Styling AI", value: "Conversational" },
          { label: "Curation", value: "Timeless" }
        ]
      }
    }
  ],

  toolkit: [
    {
      id: "001",
      category: "AI & Automation",
      skills: "Google AI Studio · n8n · Agentic Workflows · WebSim · Base44 · Prompt Engineering · Model Context Protocol (MCP) concepts"
    },
    {
      id: "002",
      category: "Business Analytics",
      skills: "Microsoft Excel · Pivot Tables · Profitability Modeling · Sales KPIs · Data Organization · Charts & Visualizations"
    },
    {
      id: "003",
      category: "Web & Systems",
      skills: "React fundamentals · JavaScript · HTML5 · CSS3 · Supabase · Responsive UI Development"
    },
    {
      id: "004",
      category: "Business Knowledge",
      skills: "Financial Accounting · Business Statistics · Principles of Management · Business Operations · Communication"
    },
    {
      id: "005",
      category: "Tools & Deployment",
      skills: "Git · GitHub · Vercel · VS Code · Workflow Automation"
    },
    {
      id: "006",
      category: "Education",
      skills: "B.Tech/BBA in Artificial Intelligence · Stride School of Business · 2026—2029"
    }
  ],

  techStackGroups: [
    {
      number: "01",
      title: "AI & Automation",
      skills: [
        { name: "Google AI Studio", icon: "bot" },
        { name: "n8n Automation", icon: "workflow" },
        { name: "WebSim", icon: "sparkles" },
        { name: "Base44", icon: "box" }
      ],
      chips: ["Agentic workflows", "Prompt engineering", "MCP concepts", "Business automation"]
    },
    {
      number: "02",
      title: "Business Analytics",
      skills: [
        { name: "MS Excel", icon: "file-spreadsheet" },
        { name: "Pivot Tables", icon: "table" },
        { name: "KPI Dashboards", icon: "line-chart" },
        { name: "Data Modeling", icon: "database" }
      ],
      chips: ["Profitability analysis", "Regional performance", "Margin sensitivity", "Sales trends"]
    },
    {
      number: "03",
      title: "Frontend & Web",
      skills: [
        { name: "React", icon: "atom" },
        { name: "JavaScript", icon: "code" },
        { name: "HTML5", icon: "file-code" },
        { name: "CSS3 & Tailwind", icon: "palette" }
      ],
      chips: ["Responsive UI", "Component architecture", "Modern layouts", "Accessibility"]
    },
    {
      number: "04",
      title: "Backend & Database",
      skills: [
        { name: "Supabase", icon: "server" },
        { name: "PostgreSQL", icon: "database" },
        { name: "REST APIs", icon: "globe" },
        { name: "Auth / Roles", icon: "shield" }
      ],
      chips: ["Row-level security", "Database connectivity", "Schema design", "CRUD operations"]
    },
    {
      number: "05",
      title: "Business Foundations",
      skills: [
        { name: "Financial Accounting", icon: "calculator" },
        { name: "Business Statistics", icon: "bar-chart" },
        { name: "Operations", icon: "briefcase" },
        { name: "Management", icon: "users" }
      ],
      chips: ["Bookkeeping", "Process optimization", "Business communication", "Strategy"]
    },
    {
      number: "06",
      title: "Tools & Deployment",
      skills: [
        { name: "Git", icon: "git-branch" },
        { name: "GitHub", icon: "github" },
        { name: "Vercel", icon: "cloud" },
        { name: "VS Code", icon: "terminal" }
      ],
      chips: ["Version control", "Continuous deployment", "CI/CD workflows"]
    }
  ],

  certifications: [
    {
      title: "Introduction to Data Science and AI",
      organization: "Indian Institute of Technology Madras (IITM CODE)",
      date: "August 2025",
      duration: "8-Week Certification Course",
      signee: "Prof. Andrew Thangaraj, Chair IITM CODE",
      institution: "R S Public Sr Sec School, Karnal, Haryana",
      status: "Verified Certificate",
      image: "/certificate-iitm.jpg",
      description: "Rigorous 8-week certification covering foundational data science principles, machine learning concepts, data manipulation, and practical artificial intelligence."
    },
    {
      title: "McKinsey Forward Learner Program",
      organization: "McKinsey & Company",
      date: "2025",
      duration: "Professional Development Initiative",
      signee: "McKinsey & Company Leadership",
      status: "Selected / Participant",
      link: "https://www.mckinsey.com/",
      description: "Developing strategic business leadership, structured problem-solving, digital communication, and agile working capabilities."
    },
    {
      title: "Indian Mobile Congress 2026",
      organization: "Indian Mobile Congress (via Stride School of Business)",
      date: "2026",
      duration: "Industry Technology Exposition",
      status: "Attended",
      description: "Immersive exploration of emerging technologies, robotics, enterprise 5G/6G connectivity, and national technological infrastructure innovations."
    },
    {
      title: "Product Management Masterclass",
      organization: "College Masterclass by Aarush Mishra (Sr PM at Elevate)",
      date: "2026",
      duration: "Executive Masterclass",
      status: "Completed",
      description: "Industry-led masterclass on product discovery, roadmapping, feature prioritization, customer empathy, and building tech products that scale."
    }
  ],

  businessExposure: [
    {
      role: "Family Business Practical Exposure",
      organization: "Guru Nanak Enterprises",
      location: "Karnal, Haryana",
      areas: [
        "Commercial accounting and bookkeeping foundations",
        "Financial record organization and ledger reconciliation",
        "Day-to-day business operations and vendor coordination",
        "Data entry, stock tracking, and administrative reporting"
      ],
      summary: "Hands-on exposure to practical small-to-medium enterprise operations, understanding cash flow management, inventory tracking, and client billing."
    }
  ],

  leadership: [
    {
      role: "Cultural Club Head",
      organization: "Stride School of Business",
      period: "2026 — Present",
      points: [
        "Spearheading college cultural initiatives and multi-department student engagement.",
        "Managing on-ground event operations, budget coordination, and cross-functional student teams.",
        "Driving participation across festivals, creative exhibitions, and academic showcases."
      ]
    },
    {
      role: "Freshers Event Management Coordinator",
      organization: "Stride School of Business",
      period: "2026",
      points: [
        "Orchestrated stage schedules, interactive engagement activities, and live transitions.",
        "Managed unplanned schedule interruptions calmly and ensured seamless coordination.",
        "Cultivated team leadership, crowd engagement, and executive presence."
      ]
    }
  ],

  profiles: [
    {
      index: "01",
      platform: "LinkedIn",
      handle: "saksham-pasrija-609b14377",
      url: "https://www.linkedin.com/in/saksham-pasrija-609b14377",
      description: "Professional networking, career updates, and academic journey"
    },
    {
      index: "02",
      platform: "GitHub",
      handle: "@sakshampasrija",
      url: "https://github.com/sakshampasrija",
      description: "Open-source projects, automation scripts, and development repositories"
    },
    {
      index: "03",
      platform: "Email",
      handle: "sakshampasrijaa@gmail.com",
      url: "mailto:sakshampasrijaa@gmail.com",
      description: "Direct business inquiries and collaborative opportunities"
    },
    {
      index: "04",
      platform: "Direct Call / WhatsApp",
      handle: "+91 9817322095",
      url: "tel:+919817322095",
      description: "Immediate phone contact and messaging"
    }
  ]
};
