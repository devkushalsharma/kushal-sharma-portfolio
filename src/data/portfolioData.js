export const profile = {
  name: "Kushal Sharma",
  role: ".NET Full Stack Developer",
  headline: "Building reliable, scalable, and user-focused web applications with .NET and Angular.",
  specialization: "ASP.NET Core Web API | C# | Angular | TypeScript | Entity Framework Core | SQL Server",
  location: "Mohali, Punjab, India",
  availability: "Immediate Joiner",
  relocation: "Open to Relocate Across India",
  email: "sharma.kushal1912@gmail.com",
  phone: "+91 821 9453442",
  phoneHref: "+918219453442",
  linkedin: "https://linkedin.com/in/kushal-sharma-0a8aa12b6/",
  resume: "Kushal Sharma - .NET Full Stack Developer Resume.pdf",
};

export const summary =
  ".NET Full Stack Developer with 1.5+ years (20 months) of professional software development experience, along with 6 months of hands-on trainee experience (2+ years overall development journey). I specialize in C#, .NET Core, ASP.NET Core Web API, Entity Framework Core, SQL Server, and Angular—developing responsive frontend interfaces, building RESTful APIs, implementing authentication and Role-Based Access Control (RBAC), managing relational databases, and troubleshooting cross-layer issues across UI, API, and database tiers in healthcare, recruitment, regulatory compliance, and online examination applications.";

export const highlights = [
  "Full-stack application development",
  "RESTful API development and integration",
  "Authentication and RBAC implementation",
  "Relational database design and optimization",
  "Third-party API integration",
  "Cross-layer debugging and troubleshooting",
];

export const skillGroups = [
  {
    title: "Backend Development",
    icon: "server",
    skills: ["C#", ".NET Core", "ASP.NET Core", "ASP.NET Core Web API", "ASP.NET MVC", "Entity Framework Core", "LINQ", "RESTful APIs", "Dependency Injection", "Middleware"],
  },
  {
    title: "Frontend Development",
    icon: "panels",
    skills: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "jQuery", "Responsive Web Design", "Frontend-Backend API Integration"],
  },
  {
    title: "Database Management",
    icon: "database",
    skills: ["Microsoft SQL Server", "MySQL", "MariaDB", "Relational Database Design", "Stored Procedures", "Joins", "Indexing", "SQL Query Optimization"],
  },
  {
    title: "Security & Integrations",
    icon: "shield",
    skills: [
      "Authentication & Authorization",
      "Role-Based Access Control (RBAC)",
      "JWT Authentication",
      "OAuth 2.0",
      "Third-Party API Integration",
      "SEC EDGAR APIs",
      "FHIR Integration",
      "Payment Gateways",
      "Background Job Scheduling",
    ],
  },
  {
    title: "Practices & Tools",
    icon: "workflow",
    skills: ["Object-Oriented Programming (OOP)", "SOLID Principles", "Design Patterns", "Cross-Layer Debugging", "Unit Testing", "Agile/Scrum", "Git", "Jira", "Visual Studio", "Visual Studio Code"],
  },
];

export const experiences = [
  {
    role: "Software Engineer (Full Stack)",
    company: "Kaspro Solutions Pvt. Ltd.",
    location: "Mohali",
    date: "May 2025 – December 2025",
    stack: ["Angular", "TypeScript", "C#", ".NET Core", "ASP.NET Core Web API", "SQL Server", "SEC EDGAR APIs"],
    bullets: [
      "Developed and maintained end-to-end modules for an Online Examination Platform using Angular, .NET Core, ASP.NET Core Web API, and SQL Server across frontend, API, and database layers.",
      "Built responsive Angular components in TypeScript and integrated RESTful Web APIs for seamless client-server data exchange.",
      "Integrated SEC EDGAR APIs (Forms 3, 4, and 5) to automate regulatory filing data ingestion and database synchronization.",
      "Designed and implemented a background job scheduler with retry mechanisms and structured logging for reliable asynchronous task execution.",
      "Troubleshot API failures, resolved data synchronization discrepancies, and optimized database queries.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Spirizen Technology Pvt. Ltd.",
    location: "Mohali",
    date: "May 2024 – May 2025",
    stack: ["Angular", "TypeScript", "C#", ".NET Core", "ASP.NET Core Web API", "SQL Server", "FHIR", "Payment Gateway APIs"],
    bullets: [
      "Developed full-stack FHIR-compliant healthcare application features using Angular, .NET Core, and SQL Server for standardized healthcare data exchange.",
      "Built Recruitment Portal workflows with end-to-end authentication, authorization, RBAC, and a background scheduler to fetch job listings via third-party APIs.",
      "Integrated payment gateway functionality into multi-level user workflows with backend validation and database persistence.",
      "Designed and maintained relational databases, SQL queries, and stored procedures while optimizing database operations.",
      "Developed RESTful APIs and connected backend services with responsive Angular frontend components.",
    ],
  },
  {
    role: "Full Stack Trainee",
    company: "CS Infotech",
    location: "Chandigarh",
    date: "September 2023 – March 2024",
    stack: [".NET Core", "Angular", "C#", "SQL Server", "RESTful APIs"],
    bullets: [
      "Developed full-stack E-commerce Application features using .NET Core, Angular, and SQL Server.",
      "Implemented end-to-end user registration, login, authentication, and authorization functionality.",
      "Built order-management workflows covering order placement, processing, and relational database integration.",
      "Connected Angular frontend components with backend RESTful APIs and debugged cross-layer application issues.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    category: "Application Development",
    title: "Online Examination Platform",
    description: "Built full-stack examination modules in Angular, .NET Core, and SQL Server, handling UI workflows, API communication, and cross-layer debugging.",
    stack: ["Angular", "TypeScript", ".NET Core", "ASP.NET Core Web API", "SQL Server"],
    mark: "OEP",
  },
  {
    number: "02",
    category: "Healthcare Technology",
    title: "Healthcare Application with FHIR Integration",
    description: "Delivered standardized healthcare data workflows across Angular frontend views, ASP.NET Core APIs, and SQL Server.",
    stack: ["Angular", ".NET Core", "ASP.NET Core Web API", "SQL Server", "FHIR"],
    mark: "HC",
  },
  {
    number: "03",
    category: "Workflow & Integrations",
    title: "Recruitment Portal",
    description: "Developed multi-role user workflows featuring RBAC, payment gateway integration, and a background scheduler to fetch the latest job listings via third-party APIs.",
    stack: ["Angular", "TypeScript", "ASP.NET Core", "SQL Server", "RBAC", "Payment APIs"],
    mark: "RP",
  },
  {
    number: "04",
    category: "E-commerce",
    title: "E-commerce Application",
    description: "Built full-stack user registration, authentication, order placement, and order-management workflows in Angular, .NET Core, and SQL Server.",
    stack: ["Angular", ".NET Core", "SQL Server", "RESTful APIs", "Authentication"],
    mark: "E-COM",
  },
  {
    number: "05",
    category: "Regulatory Technology",
    title: "Regulatory Filing System & Background Job Scheduler",
    description: "Integrated SEC EDGAR Forms 3, 4, and 5 ingestion APIs and built fault-tolerant asynchronous background job processing with retry mechanisms and structured logging.",
    stack: ["C#", ".NET Core", "ASP.NET Core Web API", "SQL Server", "SEC EDGAR APIs", "Background Jobs"],
    mark: "RFS",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    focus: "Machine Learning & AI",
    institution: "Amity Online University",
    status: "Pursuing",
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    focus: "HR",
    institution: "Government Post Graduate College",
    location: "Bilaspur, Himachal Pradesh",
    status: "May 2023",
  },
];