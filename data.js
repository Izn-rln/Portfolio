export default {
  name: "Rollin Manuel Furio",
  short: "Rlzn",
  photo: "assets/me.png",
  bg: "",
  dim: 0.55,  
  music: "",
  cv: "",
  roles: [
    "Bachelor of Science in Computer Science",
    "Software Developer",
    "Programming Languages"
  ],
  email: "rollin.furio@sorsu.edu.ph",
  gwa: "1.87",
  about: [
    "Motivated Computer Science student at Sorsogon State University with a passion for technology and problem-solving. Enthusiastic about fitness, especially calisthenics.",
    "Currently looking for an internship where I can grow as a software developer and work on real projects."
  ],
  info: [
    ["Course", "Bachelor of Science in Computer Science"],
    ["Year", "4th Year"],
    ["School", "Sorsogon State University - Bulan Campus"],
    ["Address", "Bulusan, Sorsogon"],
    ["Focus", "Web / Systems"]
  ],
  skills: [
    ["Python", 50],
    ["JavaScript", 60],
    ["Java", 30],
    ["C / C++", 45],
    ["SQL", 70]
  ],
  projects: [
    {
      title: "ScoreSafe",
      summary: "A full-stack academic records management system built for Sorsogon State University.",
      description: "It uses an Express.js backend with PostgreSQL (Neon) as the database, Firebase Authentication for Google SSO login restricted to @sorsu.edu.ph email accounts, and Cloudinary for file uploads. The frontend is plain HTML, CSS, and JavaScript organized into teacher and student views. The system has two user roles. Teachers can enroll students, record scores with optional paper image evidence, finalize grades to make them visible, manage subjects, and authorize other faculty members with an admin/teacher hierarchy. Students can view only their finalized grades on a dashboard showing their scores, subjects, and overall average.The deployment target is Vercel for both the static frontend and the Node.js serverless backend, with the database hosted on Neon's free PostgreSQL tier and images stored on Cloudinary's free tier — making the entire stack free to host.",
      category: "Web Development",
      tags: ["HTML5", "CSS3", "Vanilla JavaScript (no framework)", "Font Awesome", "Cropper.js", "Firebase JS SDK (v10)", "Node.js", "pg", "firebase-admin", "multer", "multer-storage-cloudinary", "cors", "express-rate-limit", "express-validator", "dotenv", "nodemon", "PostgreSQL"],
      link: "https://score-safe-system.vercel.app/",
      image: "assets/Screenshot 2026-12-19 200711.png",
      video: "",
      file: "",
      rating: 5
    },
    {
      title: "I.O.N. (Intellectually Overrated Nerd)",
      summary: "A JARVIS-style personal AI assistant for Windows that you can talk to by voice or text. It runs entirely on your own PC and can open apps, folders, and websites on command.",
      description: "I.O.N. is a desktop AI companion built with Electron. It sits as a floating, always-on-top window and listens through your microphone using Whisper for speech-to-text. Llama 3.2, running locally through Ollama, acts as its brain. It replies in text and synthesized speech, and it can match your language, including Filipino and Taglish. A Python device-control layer lets it open apps and folders, search the web, take screenshots, and adjust volume. A voice-profile and noise-detection module is the start of owner recognition. Everything is free and offline, with no API costs. The long-term goal is a personal assistant and diary that remembers its owner, understands humor and emotion, and later runs on Android too.",
      category: "Voice-Controlled Desktop Application",
      tags: ["ai-assistant", "voice-assistant", "jarvis", "electron", "javascript", "python", "whisper", "speech-recognition", "ollama", "llama-3", "local-ai", "offline-ai", "text-to-speech", "device-control", "voice-profile", "desktop-app", "windows", "personal-ai"],
      link: "",
      image: "assets/ION.png",
      video: "",
      file: "",
      rating: 3
    },
    {
      title: "The Runaway No",
      summary: "A playful single-page web app that asks someone on a date. The No button slides away from the cursor, and saying Yes triggers two cute are you sure? popups with cat gifs. She then plans the date step by step, and it ends with a joke subscription receipt.",
      description: "The Runaway No is a self-contained, framework-free web page (HTML, CSS and vanilla JavaScript) styled like a handwritten paper note. On a mouse or trackpad, the No button glides smoothly away and stays about an inch from the cursor. A real click makes it teleport, and the Yes button grows more eager with each dodge. Saying Yes brings up two encouragement popups built around a custom cat gif or video. If she declines those, the No button returns slow enough to catch. Every route leads to a four-step planning wizard: where (optional), what, when, and how much, the last styled as a subscribe now, pay later plan. The page ends on a humorous receipt with confetti and an Exit button. The text, media, plans and prices are all editable in one config block.",
      category: "Web Development",
      tags: ["html", "css", "javascript", "vanilla-js", "front-end", "interactive", "single-page", "meme", "runaway-button", "confession-page", "date-invite", "multi-step-form", "wizard", "micro-interactions", "animation", "confetti", "responsive", "no-framework", "humor", "romantic"],
      link: "https://clickmellifluous-salmiakki-6c9a40.netlify.app/",
      image: "assets/Screenshot 2026-12-19 215625.png",
      video: "",
      file: "assets/clickme.zip",
      rating: 4
    }
  ],
  journey: [
    ["2023 – Present", "Bachelor of Science in Computer Science (BSCS)", "Sorsogon State University (SORSU) - Bulan Campus"],
    ["2017 – 2023", "General Academic Strand (GAS)", "Bulusan National High School (BNHS)"],
    ["2015 – 2019", "Counter Strike (CS) Professional", "Computer Shop (CS)"]
  ],
  achievements: [
    { icon: "🏆", name: "Self-Award", locked: false },
    { icon: "📜", name: "OJT Certificate", locked: false },
    { icon: "💻", name: "Hackathon", locked: false },
    { icon: "🔒", name: "Next goal", locked: true }
  ],
  links: [
    ["GitHub", "Izn-rln", "https://github.com/Izn-rln"],
    ["Facebook", "Rollin Manuel Furio", "https://www.facebook.com/iznmrln/"],
    ["Discord", "izanami9592", "https://discord.com/channels/@me"]
  ]
};
