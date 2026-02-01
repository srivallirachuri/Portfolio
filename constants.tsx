
import { Project, SkillCategory, Experience, Education } from './types';

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js (Hooks & Router)", level: 90 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "HTML5 & Semantic UI", level: 95 },
      { name: "CSS3 & Responsive Design", level: 90 },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js & Express.js", level: 80 },
      { name: "Java (Core & OOP)", level: 75 },
      {name:"Jdbc Connection", level:70},
      {name:"Servlet & JSP", level:70},
      { name: "REST API Integration", level: 85 },
      { name: "Authentication (JWT)", level: 70 },
    ],
  },
  {
    title: "Database Management",
    skills: [
      { name: "SQL (MySQL)", level: 80 },
      { name: "Query Optimization", level: 65 },
      { name: "DB Schema Design", level: 75 },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & Version Control", level: 85 },
      { name: "Postman API Testing", level: 90 },
      { name: "Chrome DevTools", level: 85 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "One-Click-Resume",
    problem: "Many freshers got confused to build their resume this project is a basic resume template for students.",
    features: [
      "Exports resume as pdf",
      "Adds the template to resume",
      "The users just need to fill the form and download the resume",
      
    ],
    techStack: ["React.js","Css","Html"],
    roleLearnings: "As the lead developer, I learned to manage relational database constraints and optimize multi-table joins for complex reporting features.",
    imageUrl: "https://picsum.photos/seed/attendance/800/450",
  },
  {
    id: "2",
    title: "Job-Portal",
    problem: "This website is used for job seekers to find jobs and employers to post jobs.",
    features: [
      "Job seekers can find jobs",
      "Employers can post jobs",
      "Job seekers can apply for jobs",
      "Admin panel for managing job data",
      "Employers can manage their applications",
      "Job seekers can upload their resume",
      "Role based authentication"
    ],
    techStack: [ "React.js","Node.js", "Express.js","SQL","Postman"],
    backendExplanation: "A Node.js backend with Express.js framework and Sql database.Backend manages the job data and userdata.",
    dbSchema: "Users table with role column and job table and applications table.",
    roleLearnings:"Learned the importance of high-performance databse connectivity and roubust error logging in industrial systems.",
    imageUrl: "https://picsum.photos/seed/face/800/450",
  },
  {
    id: "3",
    title: "Login-Register page",
    problem: "Many users get confused to register and login this project is a basic login and register page",
    features: [
      "Users can register",
      "Users can login",
      "Users can logut",
      
    ],
    techStack: ["Java","JSP" ,"Servlet","Jdbc", "MySQL"],
    backendExplanation: "Java based backend with JSP and Servlet for the frontend and MySQL for the database.",
    dbSchema: "Users table with role column and job table and applications table.",
    roleLearnings: "Learned the importance of high-performance databse connectivity and roubust error logging in industrial systems.",
    imageUrl: "https://picsum.photos/seed/blog/800/450",
  },
  {
    id: "4",
    title: "E-commerce Mini Platform",
    problem: "Small businesses need a robust yet simple digital storefront with integrated inventory and order management.",
    features: [
      "Product catalog with search and sorting",
      "Shopping cart with local storage persistence",
      "Checkout workflow simulation",
      "Admin dashboard for product management"
    ],
    techStack: ["Html","Css","Javascript"],
    roleLearnings: "Learned the importance of high-performance databse connectivity and roubust error logging in industrial systems.",
    imageUrl: "https://picsum.photos/seed/shop/800/450",
  },
  {
    id: "5",
    title: "Feedback System",
    problem: "Many users get confused to give feedback this project is a basic feedback system.",
    features: [
      "Users can give feedback",
      "Users can view feedback",
      "Users can update feedback",
      "Users can delete feedback"
    ],
    techStack: ["Java", "JSP", "Servlet", "Jdbc", "MySQL"],
    backendExplanation: "Java based backend with JSP and Servlet for the frontend and MySQL for the database.",
    dbSchema: "Feedback table with user_id foreign keys, and timestamp tracking.",
    roleLearnings: "Learned the importance of high-performance databse connectivity and roubust error logging in industrial systems.",
    imageUrl: "https://picsum.photos/seed/tasks/800/450",
  },
  {
    id: "6",
    title: "Snake-Game",
    problem: "A simple web based snake game.",
    features: [
      "Snake game with high score tracking",
      "Snake game with different speeds",
      "Snake game with different sizes"
    ],
    techStack: [ "React.js","Html","Css"],
    imageUrl: "https://picsum.photos/seed/inventory/800/450",
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Full-Stack Developer Intern",
    company: "TechNova Solutions",
    period: "June 2023 - Dec 2023",
    description: [
      "Developed and maintained React.js components for a client-facing dashboard.",
      "Optimized SQL queries reducing data load time by 30%.",
      "Assisted in the migration from monolithic Java to a microservices architecture.",
      "Collaborated with UI/UX designers to implement pixel-perfect responsive designs."
    ]
  },
  {
    role: "Open Source Contributor",
    company: "GitHub / Community Projects",
    period: "2023 - Present",
    description: [
      "Contributed to various JavaScript and Java utilities.",
      "Fixed critical bugs in a community-driven React library.",
      "Improved documentation and test coverage for a Node.js middleware package."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Pragati ENgineering College",
    year: "Graduated 2027",
    subjects: ["Data Structures & Algorithms", "Database Management Systems", "Object Oriented Programming (Java)", "Software Engineering", "Web Technologies","Operating Systems"]
  }
];
