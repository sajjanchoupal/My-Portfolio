// Edit this single file to update the portfolio's content.
// portrait: set to "portrait.webp" after placing an approved photo in public/.
export const profile = {
  name: 'Sajjan Choupal',
  initials: 'SC',
  title: 'Java Full-Stack Developer',
  currentRole: 'Software Engineer',
  currentCompany: 'LTM',
  location: 'New Delhi, India',
  email: 'sajjanchoupal319@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sajjan-choupal-736066194/',
  portrait: 'portrait.jpg',
  resume: 'resume.pdf',
  experience: '4+',
  summary:
    'I build scalable backend services and responsive web applications using Java, Spring Boot, React and microservices. My experience spans enterprise healthcare, insurance and banking solutions.',
  about:
    'I am a results-driven software engineer with more than four years of experience developing enterprise applications. I enjoy translating business requirements into reliable services, integrating microservices with existing systems, optimizing queries and creating intuitive React interfaces.',
  aboutMore:
    'My work includes service and repository layer development, REST API design, release management, code reviews and Agile delivery. I bring a collaborative, problem-solving approach to building software across the full application lifecycle.',
};

export const navigation = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['education', 'Education'],
];

export const highlights = [
  { value: '4+', label: 'Years of experience' },
  { value: '3', label: 'Industry domains' },
  { value: '2', label: 'Organizations' },
];

export const roles = [
  {
    company: 'LTM',
    title: 'Software Engineer',
    location: 'Noida, India',
    period: 'Nov 2024 — Present',
    current: true,
    initials: 'L',
    stack: ['Java', 'Spring Boot', 'Microservices', 'React', 'Agile'],
    points: [
      'Develop scalable backend services with Java, Spring Boot and microservices, alongside responsive React interfaces.',
      'Diagnose and resolve technical challenges and translate customer requirements into practical solutions.',
      'Collaborate in Agile/Scrum teams to support timely project delivery.',
    ],
  },
  {
    company: 'Zensar Technology',
    title: 'Software Engineer',
    location: 'Pune, India',
    period: 'Sep 2021 — May 2024',
    initials: 'Z',
    stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs', 'Git'],
    points: [
      'Built robust backend applications and REST APIs using Java and Spring Boot.',
      'Developed and maintained microservices with Hibernate and MySQL integration.',
      'Used Git and GitHub for collaborative development and adapted to evolving technical requirements.',
    ],
  },
];

export const projects = [
  {
    id: 'equifax',
    domain: 'Banking & financial services',
    title: 'Equifax — Care/Iris Coordination System',
    visual: 'finance',
    summary: 'Commercial credit reporting and coordination system supporting informed business risk decisions.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'React'],
    details: [
      'Analyzed system workflows and data usage to investigate critical problem areas.',
      'Developed and maintained service and repository layer code.',
      'Integrated new microservices with existing legacy systems.',
      'Managed release tags and deployments to UAT and production environments.',
      'Participated in sprint planning, code reviews and user story delivery.',
    ],
  },
  {
    id: 'abdm',
    domain: 'Healthcare',
    title: 'ABDM — Grievance Portal',
    visual: 'health',
    summary: 'Grievance portal supporting the Ayushman Bharat Digital Mission and India’s digital health ecosystem.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'MySQL'],
    details: [
      'Resolved critical functional bugs and delivered feature enhancements.',
      'Developed and maintained Java and Spring Boot microservices.',
      'Worked on database and query optimization using MySQL and PostgreSQL administration tooling.',
      'Supported data integrity, privacy, security and compliance requirements.',
    ],
  },
  {
    id: 'momentum',
    domain: 'Insurance & wellness',
    title: 'Momentum Multiply — Wellness Rewards',
    visual: 'wellness',
    summary: 'Insurance wellness and rewards platform supporting healthier lifestyle choices and financial well-being.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Agile'],
    details: [
      'Developed Java and Spring Boot applications using object-oriented design principles.',
      'Contributed to debugging, troubleshooting and application maintenance.',
      'Participated in analysis, design, coding, testing and the software development lifecycle.',
      'Collaborated through daily Scrum meetings and code reviews.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Backend & architecture',
    icon: 'server',
    items: ['Java', 'Spring', 'Spring Boot', 'Microservices', 'Hibernate', 'Apache Kafka', 'REST APIs'],
  },
  {
    title: 'Frontend development',
    icon: 'code',
    items: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Cloud & infrastructure',
    icon: 'cloud',
    items: ['Google Cloud Platform', 'Docker', 'Kubernetes', 'Jenkins'],
  },
  {
    title: 'Data & persistence',
    icon: 'database',
    items: ['MySQL', 'PostgreSQL', 'SQL', 'pgAdmin', 'DBeaver', 'MySQL Workbench', 'SQL Developer'],
  },
  {
    title: 'Engineering tools',
    icon: 'terminal',
    items: ['Git', 'GitHub', 'TortoiseGit', 'Jira', 'Postman', 'Bruno', 'IntelliJ IDEA', 'Eclipse', 'STS', 'VS Code'],
  },
  {
    title: 'Delivery & collaboration',
    icon: 'workflow',
    items: ['Agile / Scrum', 'Code review', 'Debugging', 'Release management', 'Requirements analysis'],
  },
];

export const education = {
  degree: 'B.Tech in Computer Science Engineering',
  school: 'Tudi Ram Reddy Institute of Technology and Science',
  location: 'Hyderabad, India',
  period: 'Aug 2016 — Aug 2020',
};

export const certifications = [
  { name: 'Oracle Cloud Infrastructure and Data Management', detail: '2023 Certified Foundation Associate', issuer: 'Oracle' },
  { name: 'GenAI Awareness Certification', detail: 'Generative AI awareness', issuer: '' },
  { name: 'MongoDB Specialist Associate Certification', detail: 'MongoDB', issuer: 'MongoDB' },
];
