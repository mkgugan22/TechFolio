export const NAV = ["Home", "About", "Skills", "Projects", "Certificates", "Contact"];

export const SKILLS = [
  { cat: "Languages",   items: ["JavaScript", "Java", "C", "C#", "SQL (Oracle/MySQL)"] },
  { cat: "Frontend",    items: ["React.js", "Angular", "HTML5", "CSS3", "Bootstrap"] },
  { cat: "Backend",     items: ["Node.js", "Express.js", "C# / .NET"] },
  { cat: "Databases",   items: ["MongoDB", "MySQL", "Oracle SQL"] },
  { cat: "Tools & IDE", items: ["Git", "GitHub", "Figma", "Postman", "VS Code", "GitHub Copilot"] },
];

export const PROJECTS = [
  {
    name: "Campus Pass",
    color: "#6c63ff",
    desc: "MERN web app streamlining hostel outpass requests and approvals. Implements secure, role-based auth for students, tutors, HODs and wardens with real-time status tracking and downloadable passes.",
    tags: ["MERN", "Role-Based Auth", "MongoDB", "Figma"],
    link: "https://github.com/mkgugan22/CampassPass",
  },
  {
    name: "QuickLearn",
    color: "#00c896",
    desc: "Admin panel for a full-stack learning platform. Built the Course Management Module supporting CRUD operations, validation, UI logic and MongoDB integration with role-based access control.",
    tags: ["Angular", "Node.js", "Express", "MongoDB"],
    link: "#",
  },
  {
    name: "Appointment Fixer",
    color: "#ff6b6b",
    desc: "Helps organisations manage customer entries accurately with time-date scheduling and complete customer records. MEN stack with Handlebars as the template engine.",
    tags: ["MongoDB", "Express.js", "Node.js", "Handlebars"],
    link: "https://github.com/mkgugan22/AppoinmentChecker-MEN-",
  },
  {
    name: "Note Taker",
    color: "#ffd166",
    desc: "Developer-focused note-taking app covering DSA concepts, Computer fundamentals and Web development topics as a personal quick-reference guide.",
    tags: ["React.js"],
    link: "https://github.com/mkgugan22/NoteTaker",
  },
  {
    name: "Expense Tracker",
    color: "#06d6a0",
    desc: "Tracks daily income and expenses with per-entry descriptions. Calculates running totals for income, expenses and balance automatically.",
    tags: ["React.js", "State Management"],
    link: "https://github.com/mkgugan22/ExpenseTracker",
  },
  {
    name: "FitMate",
    color: "#ef476f",
    desc: "Beginner-friendly fitness app UI design featuring structured weekly workout plans with visual demonstrations, built entirely in Figma.",
    tags: ["Figma", "UI/UX Design"],
    link: "https://www.figma.com/community/file/1343751611466080604/fitmate",
  },
];

export const CERTS = [
  { name: "Meta Certified Front-End Development",  issuer: "Coursera / Meta",  bg: "#0081fb" },
  { name: "GitHub Copilot Fundamentals",           issuer: "Microsoft",        bg: "#24292e" },
  { name: "The Full Stack Development",            issuer: "Udemy",            bg: "#ec5252" },
  { name: "DSA Using Java",                        issuer: "NPTEL",            bg: "#f5a623" },
  { name: "Problem Solving",                       issuer: "HackerRank",       bg: "#2ec866" },
  { name: "Java Basics",                           issuer: "HackerRank",       bg: "#2ec866" },
  { name: "Python Course for Beginners",           issuer: "Scaler",           bg: "#5d5fef" },
];

export const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/mkgugan22",
    path: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.58 9.58 0 0112 6.84c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.74 0 .27.18.58.69.48C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gugan-m-k-792461244",
    path: "M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79zM6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z",
  },
  {
    label: "Twitter",
    href: "https://twitter.com/GUGANMK7",
    path: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.52 8.52 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z",
  },
  {
    label: "Email",
    href: "mailto:mkgugan22@gmail.com",
    path: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  },
];

export const CONTACT_LINKS = [
  {
    href: "mailto:mkgugan22@gmail.com",
    bg: "#6c63ff",
    label: "Email",
    val: "mkgugan22@gmail.com",
    icon: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  },
  {
    href: "https://www.linkedin.com/in/gugan-m-k-792461244",
    bg: "#0081fb",
    label: "LinkedIn",
    val: "gugan-m-k",
    icon: "M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79zM6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z",
  },
  {
    href: "https://github.com/mkgugan22",
    bg: "#24292e",
    label: "GitHub",
    val: "mkgugan22",
    icon: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.58 9.58 0 0112 6.84c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.74 0 .27.18.58.69.48C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z",
  },
  {
    href: "tel:+916382188427",
    bg: "#00c896",
    label: "Phone",
    val: "+91 6382188427",
    icon: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  },
];
