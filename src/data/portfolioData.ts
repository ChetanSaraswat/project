export const portfolioData = {
  personal: {
    name: "Chetan Saraswat",
    role: "Software Developer",
    headline: "Building scalable, user-centric solutions across the stack",
    tagline: "Software Developer with 2+ years of experience designing and delivering user-centric features across frontend, backend, and database systems.",
    phone: "+91 9548446151",
    email: "saraswatchetan2020@gmail.com",
    location: "Chandigarh, India",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/chetan-saraswat",
      github: "https://github.com/chetan-saraswat",
      leetcode: "https://leetcode.com/chetan-saraswat"
    }
  },

  about: {
    summary: "Software Developer with 2+ years of experience designing and delivering user-centric features across frontend, backend, and database systems. Skilled in React, Next.js, Node.js, NestJS, PostgreSQL, and Redis, with strong experience in RESTful API design, scalable architectures, automated testing, CI/CD, and containerized deployments. Product-focused engineer with experience owning features end-to-end and collaborating cross-functionally with product and design teams.",
    highlights: [
      "2+ years of Software development experience",
      "Expert in modern JavaScript/TypeScript ecosystem",
      "Strong focus on scalable architecture and clean code",
      "Experience with microservices and event-driven systems",
      "Proven track record in performance optimization",
      "Mentoring junior developers and code reviews"
    ]
  },

  experience: [
    {
      id: 1,
      company: "Zenmonk",
      position: "Software Developer",
      location: "Mohali, Punjab",
      period: "Jan 2024 – Present",
      current: true,
      achievements: [
        "Led end-to-end development of a large-scale CRM platform serving educational institutions across Latin America and Europe, owning critical frontend, backend, and database components and delivering production-grade features at scale.",
        "Architected scalable backend systems using DDD, CQRS, and event-driven microservices, reducing production issues by 30% and significantly improving system reliability and maintainability.",
        "Designed a modular NestJS + TypeScript backend with strict Domain, Application, and Infrastructure separation, enabling faster feature iteration and long-term scalability.",
        "Engineered resilient messaging infrastructure with RabbitMQ (Topic/Direct exchanges, DLQs, Retry Queues, TTL, transactional outbox/inbox), reducing messaging boilerplate by 70% through an internal library and ensuring zero data loss.",
        "Optimized PostgreSQL schemas and complex queries through indexing, caching, and normalization, achieving up to 45% faster queries and improving overall system performance.",
        "Improved frontend performance by 50% via caching strategies, lazy loading, efficient data fetching, and reusable React/Next.js components aligned with accessibility best practices.",
        "Built asynchronous microservices and a decoupled notification system consuming business events to send transactional emails without blocking core application flows.",
        "Containerized services using Docker and orchestrated deployments with Kubernetes (EKS), managing ingress, scaling, and high-availability production environments.",
        "Established robust CI/CD pipelines with GitLab CI, integrating Jest, Supertest, and SonarQube to enforce automated testing and code quality gates, improving release stability.",
        "Mentored junior developers through code reviews and architectural guidance, enforcing best practices in Clean Architecture and domain modeling across the engineering team."
      ],
      technologies: ["NestJS", "TypeScript", "React", "Next.js", "PostgreSQL", "RabbitMQ", "Docker", "Kubernetes", "GitLab CI"]
    }
  ],

  projects: [
    {
      id: 1,
      name: "Landr AI",
      description: "Built an AI-powered interview preparation platform with adaptive interview simulations, ATS-focused resume feedback, and technical question practice using Next.js (SSR) and GenAI APIs.",
      features: [
        "Adaptive interview simulations",
        "ATS-focused resume feedback",
        "Technical question practice",
        "Caching and rate limiting",
        "Subscription-based access control"
      ],
      technologies: ["Next.js", "TypeScript", "GenAI APIs", "SSR"],
      liveUrl: "https://landr-ai.vercel.app",
      githubUrl: "",
      category: "AI/ML"
    },
    {
      id: 2,
      name: "Amazon Order Service",
      description: "Engineered a production-grade order management system using NestJS with clean, modular architecture, designing scalable REST APIs and event-driven workflows.",
      features: [
        "Clean, modular architecture",
        "Scalable REST APIs",
        "Event-driven workflows",
        "Reliable asynchronous communication with RabbitMQ",
        "Transactional outbox/inbox pattern",
        "Optimized PostgreSQL schemas",
        "Distributed failure handling"
      ],
      technologies: ["NestJS", "TypeScript", "PostgreSQL", "RabbitMQ", "Docker"],
      liveUrl: "",
      githubUrl: "https://github.com/chetan-saraswat/amazon-order-service",
      category: "Backend"
    },
    {
      id: 3,
      name: "LinkedIn Clone",
      description: "Built a full-stack LinkedIn-like platform implementing posts, comments, likes, JWT authentication, real-time chat, optimized queries, server-side pagination, and Docker-based containerization.",
      features: [
        "Posts, comments, and likes",
        "JWT authentication",
        "Real-time chat",
        "Optimized queries",
        "Server-side pagination",
        "Docker-based containerization"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Docker", "WebSockets"],
      liveUrl: "",
      githubUrl: "https://github.com/chetan-saraswat/linkedin-clone",
      category: "Full Stack"
    }
  ],

  skills: {
    languages: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 90 },
      { name: "Python", level: 70 },
      { name: "C++", level: 75 },
      { name: "SQL", level: 85 },
      { name: "HTML/CSS", level: 90 }
    ],
    frameworks: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Node.js", level: 85 },
      { name: "NestJS", level: 90 },
      { name: "Express.js", level: 85 },
      { name: "Redux Toolkit", level: 80 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Material-UI", level: 80 }
    ],
    databases: [
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 80 },
      { name: "Redis", level: 85 },
      { name: "Firebase", level: 75 },
      { name: "RabbitMQ", level: 85 }
    ],
    tools: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 80 },
      { name: "Google Cloud Platform", level: 75 },
      { name: "CI/CD", level: 85 }
    ],
    concepts: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Object-Oriented Programming",
      "System Design",
      "Microservices Architecture",
      "Event-Driven Architecture",
      "Clean Architecture",
      "Domain-Driven Design"
    ]
  },

  education: [
    {
      id: 1,
      institution: "CCET, Chandigarh",
      degree: "B.E Electronics and Communication",
      location: "Chandigarh",
      period: "Dec 2020 – June 2024",
      university: "Panjab University"
    }
  ]
};

export type PortfolioData = typeof portfolioData;
