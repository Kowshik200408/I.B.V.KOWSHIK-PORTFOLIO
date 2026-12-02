// Portfolio data for Immadisetty Bheeshma Venkata Kowshik
// Extracted from official curriculum vitae

import liverAiImg from '../assets/images/project_liver_ai_1790240065361.jpg';
import leafDetectionImg from '../assets/images/project_leaf_detection_1790240080745.jpg';
import bookDonationImg from '../assets/images/project_book_donation_1790240098687.jpg';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: 'ai' | 'web';
  tools: string[];
  summary: string;
  description: string;
  image: string;
  highlights: string[];
  keyOutcomes: string;
  hasInteractiveDemo: boolean;
  demoType: 'liver' | 'leaf' | 'book';
}

export interface EducationItem {
  degree: string;
  institution: string;
  timeline: string;
  grade: string;
  gradeLabel: string;
  field?: string;
  location?: string;
  notes?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  year: string;
  duration: string;
  location: string;
  type: string;
  responsibilities: string[];
  skillsApplied: string[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  focusArea: string;
  skills: string[];
}

export interface ExtracurricularItem {
  title: string;
  organization: string;
  timeline: string;
  description: string;
  role: string;
}

export const PERSONAL_INFO = {
  fullName: "Immadisetty Bheeshma Venkata Kowshik",
  shortName: "Kowshik Immadisetty",
  headline: "Software Developer & AI/Deep Learning Practitioner",
  bio: "Computer Science and Engineering undergraduate (Class of 2026) at Vel Tech University and Software Developer Intern at Taslasoft. Passionate about building robust full-stack applications, intelligent deep learning models, and real-time medical & agricultural diagnostics.",
  phone: "+91 6302856530",
  email: "kowshikimmadisetty1977@gmail.com",
  linkedin: "https://linkedin.com/in/Immadisettykowshik",
  linkedinDisplay: "linkedin.com/in/Immadisettykowshik",
  location: "Chennai / Hyderabad, India",
  portrait: null as string | null,
  status: "Available for Software Engineering & AI Roles",
  stats: [
    { label: "B.Tech CGPA", value: "8.00", subtitle: "Vel Tech CSE (2022-2026)" },
    { label: "Software Internship", value: "Taslasoft", subtitle: "Software Developer Intern (2026)" },
    { label: "AI & Web Projects", value: "3+", subtitle: "Deep Learning, Flask, React, PHP" },
    { label: "Certifications", value: "3", subtitle: "Infosys Springboard & Cisco" }
  ]
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "Taslasoft Private Limited",
    year: "2026",
    duration: "Present / 2026",
    location: "India",
    type: "Internship",
    responsibilities: [
      "Contributing actively to end-to-end software development life cycle, implementing features and resolving technical bottlenecks.",
      "Assisting senior engineers in developing, testing, debugging, and improving production-grade software features.",
      "Collaborating closely with multidisciplinary team members and mentors to translate product requirements into maintainable technical solutions.",
      "Conducting technical research, evaluating system performance, and supporting the team in continuous integration activities.",
      "Gaining intensive hands-on experience with modern software engineering practices, testing frameworks, and deployment workflows."
    ],
    skillsApplied: ["Python", "JavaScript", "Software Testing", "Debugging", "Team Collaboration", "Agile Methodologies"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "liver-disease-prediction",
    title: "Deep Learning & Generative AI Based Approach for Liver Disease Prediction",
    year: "2026",
    category: "ai",
    tools: ["Python", "TensorFlow/Keras", "Flask", "Scikit-learn", "NumPy", "Pandas", "HTML/CSS", "JavaScript"],
    image: liverAiImg,
    summary: "An AI-powered clinical decision-support system utilizing deep learning architectures to predict liver disease risk from patient biometric indicators and diagnostic labs.",
    description: "Developed an AI-based liver disease prediction system using deep learning to enable accurate and early diagnosis. Built and deployed a Flask-based web application with Python, TensorFlow/Keras, and Scikit-learn for real-time predictions through an intuitive, clinician-friendly interface.",
    highlights: [
      "Designed deep neural network classifier trained on curated diagnostic biomarker datasets.",
      "Engineered clinical data pipeline utilizing Pandas & NumPy for outlier filtering, standard scaling, and feature correlation.",
      "Deployed a responsive Flask web service delivering low-latency inference outputs with confidence score estimates.",
      "Integrated interpretability breakdown to help clinical personnel understand key contributing indicators (Bilirubin, Albumin, Enzymes)."
    ],
    keyOutcomes: "Accurate real-time prediction model with high sensitivity for early-stage liver complications.",
    hasInteractiveDemo: true,
    demoType: "liver"
  },
  {
    id: "leaf-disease-detection",
    title: "Leaf Disease Detection Using Deep Learning",
    year: "2025",
    category: "ai",
    tools: ["Python", "Deep Learning (CNN)", "NumPy", "MySQL", "HTML5", "CSS3", "JavaScript"],
    image: leafDetectionImg,
    summary: "Computer vision solution for agricultural crop health, classifying plant leaf pathology through convolutional networks and data augmentation.",
    description: "Developed a deep learning-based leaf disease detection system using Python and NumPy for accurate image classification, enhanced through preprocessing, normalization, and data augmentation. Built an interactive web interface that allows users to upload leaf images and receive instant disease predictions with treatment guidance.",
    highlights: [
      "Trained convolutional neural network on diverse agricultural image datasets across multiple plant and crop species.",
      "Implemented comprehensive data augmentation pipeline (rotation, zoom, contrast shifts, normalization) to eliminate overfitting.",
      "Engineered database backend with MySQL to catalog scan history, crop varieties, and regional infection records.",
      "Built clean browser-based scanning UI where farmers and agronomists can upload photos and view immediate diagnostics."
    ],
    keyOutcomes: "Robust classification accuracy across diverse leaf lighting conditions with practical remediation guidance.",
    hasInteractiveDemo: true,
    demoType: "leaf"
  },
  {
    id: "book-donation-platform",
    title: "Online Book Donation Platform",
    year: "2024",
    category: "web",
    tools: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "XAMPP"],
    image: bookDonationImg,
    summary: "Community-driven peer-to-peer web platform connecting book donors with students and individuals in need, facilitating free educational resource sharing.",
    description: "Developed a web application that connects book donors with individuals in need, enabling free and efficient book sharing. Implemented secure backend functionality using PHP and MySQL with responsive design using HTML, CSS, and XAMPP for optimized local hosting and performance.",
    highlights: [
      "Architected relational database schema in MySQL managing users, book catalogs, geographic availability, and request lifecycles.",
      "Constructed secure session handling, user authentication, and input sanitization routines in PHP.",
      "Designed an accessible, mobile-responsive user interface with intuitive search, subject filtering, and status tracking.",
      "Optimized server response times utilizing local XAMPP environment and efficient SQL indexing."
    ],
    keyOutcomes: "Streamlined resource circulation platform fostering educational accessibility and community giving.",
    hasInteractiveDemo: true,
    demoType: "book"
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    description: "Core algorithmic thinking and application development",
    skills: [
      { name: "Python", level: "Advanced", tags: ["TensorFlow", "Pandas", "Flask", "NumPy"] },
      { name: "Java (Basics)", level: "Intermediate", tags: ["OOP", "Springboard Certified", "Data Structures"] },
      { name: "JavaScript (ES6+)", level: "Proficient", tags: ["Async/Await", "DOM", "Modern Standards"] }
    ]
  },
  {
    category: "Web Development",
    description: "Building responsive, modern, and interactive interfaces",
    skills: [
      { name: "ReactJS", level: "Proficient", tags: ["Hooks", "Components", "State Flow"] },
      { name: "NodeJS", level: "Proficient", tags: ["Express", "API Integration", "Runtime"] },
      { name: "HTML5 & CSS3", level: "Expert", tags: ["Responsive Design", "Flexbox/Grid", "Tailwind"] },
      { name: "PHP", level: "Proficient", tags: ["Server-Side Logic", "Session Auth", "CRUD"] }
    ]
  },
  {
    category: "Data & Artificial Intelligence",
    description: "Machine learning, neural networks, and clinical/vision modeling",
    skills: [
      { name: "Deep Learning", level: "Proficient", tags: ["CNNs", "Neural Networks", "Augmentation"] },
      { name: "TensorFlow & Keras", level: "Proficient", tags: ["Model Training", "Evaluation", "Inference"] },
      { name: "Scikit-learn", level: "Proficient", tags: ["Preprocessing", "Metrics", "Pipelines"] },
      { name: "NumPy & Pandas", level: "Advanced", tags: ["Data Wrangling", "Matrix Operations"] },
      { name: "SQL & MySQL", level: "Proficient", tags: ["Relational Design", "Complex Queries"] }
    ]
  },
  {
    category: "Tools, Platforms & Soft Skills",
    description: "Workflow optimization, collaboration, and engineering execution",
    skills: [
      { name: "VS Code & Git", level: "Advanced", tags: ["Version Control", "Extensions", "CLI"] },
      { name: "Flask & XAMPP", level: "Proficient", tags: ["Local Testing", "Microservices", "Apache/PHP"] },
      { name: "Microsoft Office", level: "Proficient", tags: ["PowerPoint", "Word", "Excel"] },
      { name: "Soft Skills", level: "Core", tags: ["Problem-solving", "Time Management", "Leadership"] }
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
    timeline: "2022 – 2026",
    grade: "8.00",
    gradeLabel: "CGPA",
    field: "Computer Science & Engineering",
    location: "Chennai, Tamil Nadu",
    notes: "Core coursework: Data Structures, Algorithms, Database Management Systems, Machine Learning, Computer Networks, Software Engineering."
  },
  {
    degree: "Senior Secondary (Class XII - MPC)",
    institution: "Jupitor Junior College",
    timeline: "2020 – 2022",
    grade: "7.70",
    gradeLabel: "CGPA",
    field: "Mathematics, Physics, Chemistry (MPC)",
    location: "Andhra Pradesh",
    notes: "Solid foundation in higher mathematics, analytical reasoning, and scientific methodology."
  },
  {
    degree: "Secondary School Certificate (Class X - SSC)",
    institution: "Sri Gayathri E.M High School",
    timeline: "2019 – 2020",
    grade: "9.50",
    gradeLabel: "CGPA",
    field: "General Science & Mathematics",
    location: "Andhra Pradesh",
    notes: "Academic excellence with distinction across core science and mathematics curriculums."
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-infosys-java",
    name: "Java Language Features and Fundamentals",
    issuer: "Infosys Springboard",
    focusArea: "Object-Oriented Programming & Core Java Architecture",
    skills: ["OOP Principles", "Java Collections", "Exception Handling", "Memory Management"]
  },
  {
    id: "cert-infosys-dsa-python",
    name: "Data Structure and Algorithm Using Python",
    issuer: "Infosys Springboard",
    focusArea: "Algorithmic Complexity & Python Data Structures",
    skills: ["Time/Space Complexity", "Trees & Graphs", "Searching/Sorting", "Recursion"]
  },
  {
    id: "cert-cisco-ccna",
    name: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    focusArea: "Network Architecture, Protocols & Infrastructure",
    skills: ["IPv4/IPv6 Addressing", "Ethernet Switching", "TCP/IP & OSI Model", "Network Security"]
  }
];

export const EXTRACURRICULARS: ExtracurricularItem[] = [
  {
    title: "Aptimind Contest Participant",
    organization: "Vel Tech University",
    timeline: "2023 – 2025",
    role: "Competitor",
    description: "Actively participated across consecutive editions of the university-wide Aptimind problem-solving and aptitude evaluation competitions, sharpening quantitative aptitude, logic, and rapid critical thinking."
  },
  {
    title: "Lavaza Cultural Festival Organizer & Volunteer",
    organization: "Vel Tech University Annual Cultural Event",
    timeline: "2nd & 3rd Year (2023 – 2025)",
    role: "Event Coordinator & Volunteer",
    description: "Contributed to the successful execution of the university's flagship annual cultural festival, serving as a student volunteer and coordinator under senior faculty supervision to manage schedules, guest logistics, and stage operations."
  }
];
