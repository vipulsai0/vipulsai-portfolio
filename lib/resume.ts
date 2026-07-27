// Single source of truth for all resume content rendered across the site.
// Sourced from Vipulsai Atmakuri's resume.

export const profile = {
  name: "Vipulsai Atmakuri",
  role: "Java Full Stack Developer",
  degree: "B.Tech Computer Science Engineering, 2025",
  headline: "Engineering Beyond Limits.",
  subheadline:
    "Java Full Stack Developer. B.Tech Computer Science Engineering, 2025.",
  email: "vipulsai19@gmail.com",
  phone: "+91-8328509808",
  location: "Hyderabad, Telangana",
  links: {
    github: "https://github.com/vipulsai0",
    linkedin: "https://linkedin.com/in/vipulsai",
  },
};

export const skills = {
  languages: ["Java", "Python", "JavaScript", "C"],
  web: ["HTML", "CSS", "REST APIs", "React"],
  frameworks: ["Django", "Flask", "JSP", "Spring (Java Stack)"],
  databases: ["MySQL", "SQL", "MongoDB"],
  core: ["Data Structures", "Algorithms", "OOP", "SDLC"],
  tools: ["Git", "GitHub", "VS Code", "Eclipse"],
};

export const skillPillars = [
  {
    title: "Backend Logic",
    body: "Java-driven services, REST APIs, and clean OOP architecture built on solid SDLC foundations.",
    accent: "purple",
  },
  {
    title: "Frontend Craft",
    body: "Responsive, accessible interfaces with React, semantic HTML and CSS that stay fast on every device.",
    accent: "cyan",
  },
  {
    title: "Full Stack Integration",
    body: "Seamless wiring of frontend and backend — data models, endpoints and UI that speak the same language.",
    accent: "violet",
  },
];

export const projects = [
  {
    id: "species",
    title: "Image-Based Species Recognition",
    subtitle: "Python · TensorFlow · Keras",
    blurb:
      "CNN image-classification model automating species detection from imagery with high accuracy and deep-learning-tuned prediction performance.",
    tags: ["Deep Learning", "CNN", "Computer Vision"],
    span: "small",
  },
  {
    id: "chatbot",
    title: "Chatbot Assistance System",
    subtitle: "Python · Django · NLP",
    blurb:
      "NLP-powered assistant with intelligent query processing that cuts manual support effort and lifts response accuracy.",
    tags: ["NLP", "Django", "Automation"],
    span: "split",
  },
  {
    id: "certs",
    title: "Certifications",
    subtitle: "Full Stack & Cloud Credentials",
    blurb: "",
    tags: [],
    span: "wide",
    items: [
      { name: "Java Full Stack Development", org: "Codegnan Institute", year: "2025–26" },
      { name: "Software Engineering Virtual Internship", org: "J.P. Morgan (Forage)", year: "2025" },
      { name: "Cloud Certification", org: "Google Cloud Qwiklabs", year: "2025" },
      { name: "Database Certification", org: "MongoDB", year: "2025" },
    ],
  },
  {
    id: "education",
    title: "Education",
    subtitle: "B.Tech Computer Science Engineering",
    blurb: "",
    tags: [],
    span: "wide",
    items: [
      { name: "B.Tech, Computer Science", org: "Vardhaman College of Engineering", year: "2021–2025" },
      { name: "Intermediate — 88.2%", org: "Narayana Junior College", year: "2019–2021" },
      { name: "SSC — GPA 9.3", org: "Narayana High School", year: "2019" },
    ],
  },
];

export const philosophy =
  "Development is more than just writing code—it is about architecting solutions. By bridging complex backend logic with intuitive frontend design, I build full-stack applications that anticipate user needs and scale without limits.";
