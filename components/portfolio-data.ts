export type NavItem = {
  label: string;
  href: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  summary: string[];
};

export type SkillCategory = {
  title: string;
  icon: string;
  skills: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  stack: string[];
  description: string;
  features: string[];
  repo?: string;
};

export type AchievementItem = {
  title: string;
  detail: string;
};

export type EducationItem = {
  title: string;
  institute: string;
  detail: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" }
];

export const heroRoles = [
  
  "Software Developer",
  "Java Backend",
  "ASP .NET Backend"
];

export const aboutPoints = [
   "Computer Science Engineering graduate and PG-DAC student at CDAC Pune with a strong foundation in Java backend, .NET backend, enterprise application development, and scalable system design.",

  "Experienced in building scalable web applications using Java, Spring Boot, .NET Core, REST APIs, React.js, and MySQL, including real-world projects for attendance monitoring, performance evaluation, and management systems.",

  "Passionate about backend architecture, API-first development, database management, and full-stack engineering, with a strong problem-solving mindset and continuous learning through practical implementation."

];

export const experiences: ExperienceItem[] = [
  {
    company: "Technocipher IT Solutions",
    role: "Web Development Intern (Java Backend)",
    duration: "Jan 2025 - Aug 2025",
    summary: [
      "Developed scalable Java backend modules using Spring Boot.",
      "Designed secure REST APIs using MVC architecture.",
      "Worked with JDBC Template and optimized MySQL queries.",
      "Implemented Spring Security authentication and authorization.",
      "Used AI tools like ChatGPT and GitHub Copilot for debugging and performance optimization."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "</>",
    skills: ["Java", "C", "C++", "C#"]
  },
  {
    title: "Frontend",
    icon: "UI",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"]
  },
  {
    title: "Backend",
    icon: "API",
    skills: ["Spring Boot", "Spring Data JPA", "Hibernate", "JDBC", "Node.js", "ASP.NET Core","Entity Framework"]
  },
  {
    title: "Database",
    icon: "DB",
    skills: ["MySQL", "MongoDB","SQL Server"]
  },
  {
    title: "Tools And Deployment",
    icon: "Tools And Deployment",
    skills: ["Git", "GitHub", "Postman", "Azure", "AWS"]
  }
];

export const projects: ProjectItem[] = [
  {
    id: "nutrifit",
    name: "NutriFit",
    stack: ["ASP.NET Core", "React.js", "MySQL", "Azure","Entity Framework","Github"],
    description: "A modern workout and diet intelligence platform for personalized health tracking.",
    features: [
      "Workout and diet management platform",
      "JWT authentication and secure access control",
      "BMI recommendation engine for custom guidance",
      "Real-time dashboard for activity and metrics",
      "Async optimization and caching for faster response",
      "Deployed on Azure for cloud scalability"
    ],
    repo: "https://github.com/harode12/NutriFit"
  },
  {
    id: "academix",
    name: "Academix",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js","Github"],
    description: "Attendance monitoring and performance evaluation system with real-time academic insights.",
    features: [
      "Role-based dashboards for students, faculty, and admins",
      "REST APIs with Node.js and Express.js",
      "Real-time analytics and report visualization",
      "Automated defaulter alerts for attendance monitoring"
    ],
    repo: "https://github.com/pratikkanap/Academix"
  },
  {
    id: "Krishi AI",
    name: "Krishi AI",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Spring Boot", "Python","Github"],
    description: "AI-powered smart farming platform for crop diagnosis, predictive analytics, and real-time agricultural insights.",
    features: [
  "AI-powered crop disease detection with real-time smart analysis.",
  
  "Voice-enabled multilingual assistant with offline-first support.",
  
  "Smart farming platform with irrigation planning, marketplace, and predictive analytics."
],
    repo: "https://github.com/pratikkanap/KrishiAI"
  }
];

export const achievements: AchievementItem[] = [
  {
    title: "Hands-on Full Stack Projects",
    detail: "Built and deployed production-style projects using Java backend and MERN/React ecosystems."
  },
  {
    title: "Backend Engineering Focus",
    detail: "Designed secure APIs, optimized SQL workflows, and implemented authentication-driven architecture."
  },
  {
    title: "Continuous Learning Mindset",
    detail: "Actively explores modern tools and AI-assisted workflows for faster debugging and better code quality."
  }
];

export const education: EducationItem[] = [
  {
    title: "PG-DAC",
    institute: "CDAC Pune | Percentage: 62%",
    detail: "Post Graduate Diploma in Advanced Computing",
    
  },
  {
    title: "B.Tech Computer Science And Engineering",
    institute: "Tatyasaheb Kore Institute of Engineering And Technology, Warananagar| Percentage: 69%",
    detail: "Undergraduate degree with focus on software engineering fundamentals",

  },
  {
    title: "CBSE 12th",
    institute: "Kendriya Vidyalaya Pune | Percentage: 64%",
    detail: "Senior Secondary Education",
  },
  {
    title: "CBSE 10th",
    institute: "Kendriya Vidyalaya Pune| Percentage: 68%",
    detail: "Secondary Education",
  }
];

export const contact = {
  phone: "+91-7276086907",
  email: "kanappratik@gmail.com",
  github: "https://github.com/pratikkanap",
  linkedin: "https://www.linkedin.com/in/kanap-pratik/",
  location: "Sangli, Maharashtra",
  resume: "/Resume_Kanap_Pratik.pdf"
};

