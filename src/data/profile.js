// ======================================================
// CENTRALIZED PORTFOLIO DATA
// ======================================================

export const profile = {
    name: "Atanu Manna",

    role: "Full Stack Developer",

    specialization: "MERN Stack & AI Integration",

    headline:
        "Building secure, responsive MERN applications with practical AI integrations.",

    location: "Kolkata, West Bengal, India",

    relocation: "Willing to relocate anywhere in India",

    availability: {
        status: "Immediate Joiner",
        noticePeriod: "0 days",
        openToWork: true,
        roles: [
            "Full Stack Developer",
            "MERN Stack Developer",
            "Backend Developer",
            "Node.js Developer",
            "React.js Developer",
            "AI Integration Developer",
            "Frontend Developer",
        ],
    },

    contact: {
        email: "amanna307@gmail.com",
        phone: "+91 8327460281",
        phoneLink: "tel:+918327460281",
        github: "https://github.com/Atanu93",
        linkedin: "https://linkedin.com/in/atanu18",
    },

    resume: {
        viewUrl:
            "https://drive.google.com/file/d/1_uYbrByjYJtMXRcqhgeXh57LBb-B75K_/view?usp=drive_link",

        downloadUrl:
            "https://drive.google.com/uc?export=download&id=1_uYbrByjYJtMXRcqhgeXh57LBb-B75K_",
    },

    about: [
        "I'm an Information Technology graduate and Full Stack Developer based in Kolkata, India, with hands-on experience building responsive web applications using the MERN stack.",

        "My work focuses on secure backend APIs, reusable React components, real-time communication, authentication, database integration, and practical AI-powered features.",

        "I completed a Full Stack Developer internship at SETU, where I gained experience in frontend development, API integration, debugging, API testing, cloud deployment, and AI-powered feature integration.",

        "I'm currently expanding my knowledge of Next.js, Docker, PostgreSQL, and System Design while seeking opportunities to contribute to collaborative engineering teams.",
    ],

    stats: [
        {
            id: "projects",
            value: "3+",
            label: "Flagship Full-Stack Projects",
        },
        {
            id: "internship",
            value: "1",
            label: "Completed Internship",
        },
        {
            id: "cgpa",
            value: "7.00",
            label: "B.Tech CGPA",
        },
        {
            id: "deployed",
            value: "100%",
            label: "Live-Deployed Full-Stack Projects",
        },
    ],
};

// ======================================================
// NAVIGATION
// ======================================================

export const navigation = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Contact", href: "#contact", id: "contact" },
];

// ======================================================
// PROFESSIONAL EXPERIENCE
// ======================================================

export const experiences = [
    {
        id: "setu-internship",

        title: "Full Stack Developer Intern",

        company: "SETU",

        location: "Remote",

        duration: "June 2025 – July 2025",

        employmentType: "Internship",

        status: "Completed",

        highlights: [
            "Began by developing small, responsive frontend applications and reusable React.js UI components.",

            "Moved into debugging existing modules, identifying UI and logic defects, and performing API testing to validate endpoint behavior and edge cases.",

            "Contributed to frontend UI development and REST API integration for a corporate collaboration product feature.",

            "Assisted with cloud deployment, iterative bug fixes, and AI-powered feature and prompt integration in a collaborative engineering team.",
        ],

        technologies: [
            "React.js",
            "Node.js",
            "REST APIs",
            "API Testing",
            "Debugging",
            "UI Integration",
            "Cloud Deployment",
            "Generative AI Integration",
        ],
    },
];

// ======================================================
// FLAGSHIP FULL-STACK PROJECTS
// ======================================================

export const projects = [
    {
        id: "imagify",

        title: "Imagify",

        subtitle: "AI Image Generation Platform",

        category: "Generative AI · Full Stack",

        featured: true,

        description:
            "An AI-powered image generation and editing platform featuring reusable character profiles, credit-based usage, secure authentication, and integrated payments.",

        liveUrl: "https://imagify-27.vercel.app/",

        githubUrl: "https://github.com/Atanu93/Imagify_27",

        accent: "violet",

        highlights: [
            "Built an AI image generation and editing platform with JWT authentication and a credit-based usage system.",

            "Integrated Google Gemini and Clipdrop APIs for text-to-image, image-to-image, editing, and regeneration workflows.",

            "Added Character Memory reusable profiles to preserve character traits across generations and sessions.",

            "Integrated Stripe Checkout and webhooks, Cloudinary media workflows, and MongoDB/Mongoose for payments, media, users, and generation history.",
        ],

        technologies: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "JWT",
            "Stripe",
            "Cloudinary",
            "Google Gemini API",
            "Clipdrop API",
            "Tailwind CSS",
        ],
    },

    {
        id: "chatify",

        title: "Chatify",

        subtitle: "Real-Time Chat Platform",

        category: "Real-Time Communication · Full Stack",

        featured: true,

        description:
            "A responsive real-time messaging platform with authentication, online presence, media sharing, API rate limiting, and centralized state management.",

        liveUrl: "https://chatify-social.vercel.app/login",

        githubUrl: "https://github.com/Atanu93/chatify_app_2026",

        accent: "cyan",

        highlights: [
            "Engineered real-time messaging with JWT authentication, protected routes, online presence, and Socket.io communication.",

            "Secured media upload workflows with Cloudinary and integrated Arcjet API rate limiting.",

            "Centralized authentication, socket, and online-user state with Zustand for scalable frontend state management.",

            "Delivered a responsive Tailwind and DaisyUI interface and deployed the full-stack application to the cloud.",
        ],

        technologies: [
            "MERN Stack",
            "Socket.io",
            "JWT",
            "Zustand",
            "Cloudinary",
            "Arcjet",
            "Tailwind CSS",
            "DaisyUI",
        ],
    },

    {
        id: "e-learning",

        title: "AI-Powered E-Learning Platform",

        subtitle: "RAG Chatbot",

        category: "EdTech · Generative AI",

        featured: true,

        description:
            "A full-stack learning platform with course discovery, quizzes, progress tracking, and a retrieval-augmented AI chatbot for course-content questions.",

        liveUrl:
            "https://e-learning-platform-ten-umber.vercel.app/",

        githubUrl:
            "https://github.com/Atanu93/E_Learning_platform",

        accent: "emerald",

        highlights: [
            "Developed an e-learning platform with 10+ courses and modules, search, filtering, quizzes, scoring, and progress tracking.",

            "Built a RAG chatbot using LangChain, vector embeddings, and Google Gemini for accurate course-content Q&A.",

            "Designed Express REST APIs with Mongoose and MongoDB and managed application state with React Context and hooks.",

            "Delivered a responsive Tailwind CSS interface across mobile, tablet, and desktop screens.",
        ],

        technologies: [
            "MERN Stack",
            "TypeScript",
            "LangChain",
            "Vector Embeddings",
            "Google Gemini",
            "Express.js",
            "MongoDB",
            "Tailwind CSS",
            "React Context",
            "React Hooks",
        ],
    },
];

// ======================================================
// ALGORITHMIC PROJECTS
// ======================================================

export const algorithmicProjects = [
    {
        id: "noise-filtering",

        title: "Noise Filtering",

        subtitle: "Core Algorithmic Module (Python)",

        category: "Image Processing & Restoration",

        badge:
            "Core Algorithm / Headless Module — Repository Only (No Frontend UI by Design)",

        description:
            "A standalone Python-based image noise filtering and restoration project focused on core preprocessing, noise detection, and adaptive noise-reduction techniques.",

        githubUrl:
            "https://github.com/Atanu93/Noise-Filtering",

        liveUrl: null,

        highlights: [
            "Implemented image preprocessing and noise-reduction logic for Gaussian, salt-and-pepper, and speckle noise.",

            "Designed a standalone algorithmic project without a web frontend, prioritizing filtering techniques and modular computational implementation.",

            "Explored classical and adaptive image restoration methods and quality evaluation using PSNR and SSIM.",
        ],

        technologies: [
            "Python",
            "OpenCV",
            "NumPy",
            "Image Processing",
            "Adaptive Filtering",
            "PSNR",
            "SSIM",
        ],
    },
];

// ======================================================
// TECHNICAL SKILLS
// ======================================================

export const skillGroups = [
    {
        id: "languages",

        title: "Programming Languages",

        skills: [
            { name: "JavaScript (ES6+)", level: "Core" },
            { name: "TypeScript", level: "Working" },
            { name: "Java", level: "Working" },
            {
                name: "Python",
                level: "Working",
                context: "Algorithmic programming and scripting — Noise Filtering project",
            },
        ],
    },

    {
        id: "frontend",

        title: "Frontend Development",

        skills: [
            { name: "React.js", level: "Core" },
            { name: "HTML5", level: "Core" },
            { name: "CSS3", level: "Core" },
            { name: "Tailwind CSS", level: "Core" },
            { name: "Responsive UI", level: "Core" },
            { name: "DaisyUI", level: "Working" },
            { name: "Zustand", level: "Working" },
        ],
    },

    {
        id: "backend",

        title: "Backend Development",

        skills: [
            { name: "Node.js", level: "Core" },
            { name: "Express.js", level: "Core" },
            { name: "REST APIs", level: "Core" },
            { name: "JWT", level: "Core" },
            { name: "bcrypt", level: "Core" },
            { name: "Socket.io", level: "Working" },
            { name: "RBAC", level: "Working" },
            { name: "Arcjet Rate Limiting", level: "Working" },
        ],
    },

    {
        id: "databases",

        title: "Databases",

        skills: [
            { name: "MongoDB", level: "Core" },
            { name: "Mongoose", level: "Core" },
            { name: "MySQL", level: "Working" },
            { name: "SQL", level: "Working" },
        ],
    },

    {
        id: "ai-integrations",

        title: "AI & Third-Party Integrations",

        skills: [
            { name: "Google Gemini API", level: "Working" },
            { name: "Clipdrop API", level: "Working" },
            { name: "LangChain", level: "Working" },
            { name: "Vector Embeddings", level: "Working" },
            { name: "RAG Pipelines", level: "Working" },
            { name: "Stripe Checkout", level: "Working" },
            { name: "Stripe Webhooks", level: "Working" },
            { name: "Cloudinary", level: "Working" },
        ],
    },

    {
        id: "tools",

        title: "Tools & Deployment",

        skills: [
            { name: "Git", level: "Core" },
            { name: "GitHub", level: "Core" },
            { name: "Postman", level: "Working" },
            { name: "Vercel", level: "Working" },
            { name: "Render", level: "Working" },
            { name: "Cloud Deployment", level: "Working" },
            { name: "API Testing", level: "Working" },
            { name: "Debugging", level: "Working" },
        ],
    },

    {
        id: "core-cs",

        title: "Computer Science Fundamentals",

        skills: [
            { name: "Data Structures & Algorithms", level: "Working" },
            { name: "OOP", level: "Working" },
            { name: "DBMS", level: "Working" },
            { name: "Operating Systems", level: "Working" },
        ],
    },

    {
        id: "exploring",

        title: "Currently Exploring",

        skills: [
            { name: "Next.js", level: "Exploring" },
            { name: "Docker", level: "Exploring" },
            { name: "PostgreSQL", level: "Exploring" },
            { name: "System Design", level: "Exploring" },
            { name: "Open Source", level: "Exploring" },
        ],
    },
];

// ======================================================
// EDUCATION
// ======================================================

export const education = [
    {
        id: "btech",

        degree: "Bachelor of Technology (B.Tech)",

        specialization: "Information Technology",

        institution: "RCC Institute of Information Technology",

        location: "Kolkata, West Bengal, India",

        duration: "2022 – 2026",

        result: "7.00/10.00 CGPA",

        status: "Completed",
    },

    {
        id: "higher-secondary",

        degree: "Higher Secondary (Class XII)",

        institution: "West Bengal Council of Higher Secondary Education",

        duration: "2022",

        result: "85%",

        status: "Completed",
    },
];

// ======================================================
// CERTIFICATIONS
// ======================================================

export const certifications = [
    {
        id: "dsa-certification",

        title: "Mastering Data Structures & Algorithms using C & C++",

        instructor: "Abdul Bari",

        platform: "Udemy",

        category: "Data Structures & Algorithms",
    },
];

// ======================================================
// ADDITIONAL INFORMATION
// ======================================================

export const additionalInfo = {
    qualities: [
        "Problem Solving",
        "Team Collaboration",
        "Team Management",
        "Attention to Detail",
        "Adaptability",
    ],

    interests: [
        "Exploring New Technologies",
        "Responsive Web Design",
        "Cricket",
        "Current Affairs",
        "Open Source Contributions",
    ],

    languages: [
        { name: "Bengali", proficiency: "Native" },
        { name: "English" },
        { name: "Hindi" },
    ],
};
