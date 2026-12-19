export const FILES = [
  { id: "about", icon: "👤", color: "#22d3ee", file: "About.exe", title: "About", note: "Who I am" },
  { id: "skills", icon: "⚡", color: "#a78bfa", file: "Skills.dll", title: "Skills", note: "What I can do" },
  { id: "projects", icon: "📁", color: "#fbbf24", file: "Projects", title: "Projects", note: "What I built" },
  { id: "achievements", icon: "🗂️", color: "#34d399", file: "Achievements", title: "Achievements", note: "Awards & files" },
  { id: "journey", icon: "📄", color: "#fb7185", file: "Journey.txt", title: "Journey", note: "My story" },
  { id: "contact", icon: "✉️", color: "#60a5fa", file: "Contact.mail", title: "Contact", note: "Say hello" }
];

export const NAV = [
  { id: "hero", label: "Home" },
  ...FILES.map(({ id, title }) => ({ id, label: title }))
];
