// Mock data for portfolio

export const personalInfo = {
  name: "Dharmadi Balaji",
  role: "Full Stack Developer",
  tagline: "Building scalable full-stack applications with AI-ready architecture",
  location: "Hyderabad, India",
  email: "balu50764@gmail.com",
  phone: "+91 9398209142",
  github: "https://github.com/balaji-dev",
  linkedin: "https://linkedin.com/in/dharmadi-balaji"
};

export const aboutText = `Experienced Full Stack Developer specializing in building robust, scalable applications using Java and React. I focus on creating AI-ready architectures that bridge modern frontend experiences with powerful backend systems. My expertise spans across enterprise application development, with a strong emphasis on clean code, system design, and implementing intelligent features that solve real-world problems.`;

export const skills = {
  languages: [
    { name: "Java", icon: "coffee" },
    { name: "Python", icon: "code" },
    { name: "JavaScript", icon: "code-2" },
    { name: "SQL", icon: "database" }
  ],
  frontend: [
    { name: "React", icon: "layout" },
    { name: "HTML5", icon: "file-code" },
    { name: "CSS3", icon: "palette" },
    { name: "Tailwind CSS", icon: "paintbrush" }
  ],
  backend: [
    { name: "Spring Boot", icon: "server" },
    { name: "Flask", icon: "flask-conical" },
    { name: "REST APIs", icon: "api" },
    { name: "MySQL", icon: "database" }
  ],
  tools: [
    { name: "Git", icon: "git-branch" },
    { name: "MySQL", icon: "database" },
    { name: "Postman", icon: "send" },
    { name: "VS Code", icon: "code" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Smart Grocery Management System",
    description: "A comprehensive full-stack e-commerce platform with intelligent recommendation capabilities and modern admin controls.",
    techStack: ["Spring Boot", "React", "MySQL", "REST API"],
    features: [
      "Rule-based recommendation engine with AI abstraction layer",
      "Complete cart and checkout functionality",
      "Admin dashboard with inventory management",
      "JSON-structured API responses for easy AI integration",
      "Scalable architecture ready for OpenAI integration"
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc3NTI5MzQ4Mnww&ixlib=rb-4.1.0&q=85",
    github: "https://github.com/balaji-dev/smart-grocery"
  },
  {
    id: 2,
    title: "Brain Stroke Prediction System",
    description: "Machine learning application using Convolutional Neural Networks to predict brain stroke risk with high accuracy.",
    techStack: ["Python", "TensorFlow", "CNN", "Flask"],
    features: [
      "Deep learning model with CNN architecture",
      "Medical data preprocessing and analysis",
      "Real-time prediction API",
      "Visual data representation and insights"
    ],
    image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc3NTI5MzQ4Mnww&ixlib=rb-4.1.0&q=85",
    github: "https://github.com/balaji-dev/brain-stroke-prediction"
  },
  {
    id: 3,
    title: "Cyber Security ML Project",
    description: "Machine learning solution for detecting and preventing cyber security threats using advanced algorithms.",
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    features: [
      "Threat detection algorithms",
      "Network traffic analysis",
      "Anomaly detection system",
      "Security metrics dashboard"
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwyfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc3NTI5MzQ4Mnww&ixlib=rb-4.1.0&q=85",
    github: "https://github.com/balaji-dev/cybersecurity-ml"
  },
  {
    id: 4,
    title: "E-commerce UI",
    description: "Modern, responsive e-commerce user interface with smooth animations and intuitive user experience.",
    techStack: ["React", "Tailwind CSS", "JavaScript", "HTML5"],
    features: [
      "Responsive product catalog",
      "Shopping cart functionality",
      "Modern UI/UX design",
      "Mobile-first approach"
    ],
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc3NTI5MzQ4Mnww&ixlib=rb-4.1.0&q=85",
    github: "https://github.com/balaji-dev/ecommerce-ui"
  }
];

export const highlights = [
  {
    title: "AI-Ready Architecture",
    description: "Designing systems with abstraction layers that seamlessly integrate AI capabilities",
    icon: "brain"
  },
  {
    title: "Full-Stack Development",
    description: "End-to-end application development from database design to responsive frontends",
    icon: "layers"
  },
  {
    title: "Real-World Solutions",
    description: "Building practical applications that solve actual business and user problems",
    icon: "target"
  },
  {
    title: "Clean Code Advocate",
    description: "Writing maintainable, scalable code following industry best practices",
    icon: "code"
  }
];
