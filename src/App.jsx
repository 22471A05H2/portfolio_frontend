import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowUp,
  FaJava,
  FaPython,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

// ================= NAVBAR =================
const Navbar = () => {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = ["about", "skills", "certificates"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const link = (id, label) => (
    <a
      href={`#${id}`}
      onClick={() => setActive(id)}
      className={`px-4 py-2 rounded-xl transition ${
        active === id
          ? "bg-gradient-to-r from-blue-500 to-cyan-400 text-black"
          : "text-gray-300 hover:text-white"
      }`}
    >
      {label}
    </a>
  );

  return (
    <div className="fixed top-0 left-60 right-0 flex justify-end items-center px-10 py-4 bg-black/70 backdrop-blur border-b border-gray-800 z-50">
      <div className="flex gap-4">
        {link("about", "About Me")}
        {link("skills", "Skills")}
        {link("certificates", "Achievements")}
      </div>
    </div>
  );
};

// ================= SIDEBAR =================
const Sidebar = () => (
  <div className="fixed left-0 top-0 h-full w-60 bg-black text-white flex flex-col items-center justify-center border-r border-gray-800">
    <img
      src="/formalmaniimage.jpg"
      className="w-28 h-28 rounded-full border-4 border-cyan-400 shadow-[0_0_30px_#22d3ee] mb-4"
    />
    <h2 className="text-xl font-bold">ManiKanta Mallela</h2>
    <p className="text-sm text-gray-400">Java Full Stack Developer</p>
  </div>
);

// ================= SCROLL BUTTON =================
const ScrollTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setShow(window.scrollY > 300);
    });
  }, []);

  return (
    show && (
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-cyan-400 p-3 rounded-full text-black"
      >
        <FaArrowUp />
      </motion.button>
    )
  );
};

// ================= ABOUT =================
const About = () => (
  <section
    id="about"
    className="min-h-screen ml-60 pt-28 px-10 bg-black text-white"
  >
    <h1 className="text-5xl text-center font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text mb-6">
      About Me
    </h1>

    <p className="text-center text-gray-400 mb-10">
      Discover my learning journey in Java Full Stack Development.
    </p>

    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl max-w-4xl mx-auto border border-gray-700 shadow-xl">

      <div className="flex items-center gap-5 mb-4">
        <img
          src="/formalmaniimage.jpg"
          className="w-20 h-20 rounded-full border-4 border-cyan-400 shadow-[0_0_25px_#22d3ee]"
        />
        <div>
          <h2 className="text-2xl font-bold">ManiKanta Mallela</h2>
          <p className="text-cyan-400">Aspiring Java Full Stack Developer</p>
        </div>
      </div>

      <p className="text-gray-300">
        Passionate Computer Science student learning Java Full Stack Development,
        focused on Spring Boot and React.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">
        <div className="bg-gray-800 p-4 rounded-xl text-center">📅 Nov 24, 2004</div>
        <div className="bg-gray-800 p-4 rounded-xl text-center">📍 Narasaraopet</div>
        <div className="bg-gray-800 p-4 rounded-xl text-center">🎯 Java Full Stack</div>
        <div className="bg-gray-800 p-4 rounded-xl text-center">🎓 B.Tech CSE</div>
      </div>
    </div>
  </section>
);

// ================= SKILLS =================
const SkillCard = ({ icon, name, percent }) => {
  const [show, setShow] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onClick={() => setShow(!show)}
      className="bg-gray-900 p-5 rounded-xl border border-gray-700 cursor-pointer"
    >
      <div className="flex justify-between text-cyan-400">
        {icon} {name}
        <span className="text-xs">Click</span>
      </div>

      {show && (
        <>
          <div className="bg-gray-700 h-2 mt-3 rounded">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: percent }}
              className="h-2 bg-blue-500"
            />
          </div>
          <p className="text-right text-sm mt-1">{percent}</p>
        </>
      )}
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="min-h-screen ml-60 pt-28 px-10 bg-black text-white">
    <h1 className="text-5xl text-center text-blue-400 mb-10">
      Technical Skills
    </h1>

    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-cyan-400 mb-4">Programming</h2>
        <div className="space-y-4">
          <SkillCard icon={<FaJava />} name="Java" percent="85%" />
          <SkillCard icon={<FaPython />} name="Python" percent="90%" />
          <SkillCard icon={<FaJs />} name="JavaScript" percent="90%" />
        </div>
      </div>

      <div>
        <h2 className="text-pink-400 mb-4">Frontend</h2>
        <div className="space-y-4">
          <SkillCard icon={<FaReact />} name="React" percent="88%" />
          <SkillCard icon={<FaHtml5 />} name="HTML" percent="95%" />
          <SkillCard icon={<FaCss3Alt />} name="CSS" percent="95%" />
        </div>
      </div>
    </div>
  </section>
);

// ================= CERTIFICATES =================
const Certificates = () => (
  <section id="certificates" className="min-h-screen ml-60 pt-28 px-10 bg-black text-white">
    <h1 className="text-5xl text-center text-yellow-400 mb-10">
      Certificates & Achievements
    </h1>

    <div className="grid md:grid-cols-3 gap-6">
      {["Coding Contest", "Hi-Tech Fest", "Idea Pitching"].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-900 p-5 rounded-xl border border-gray-700"
        >
          <h3>🏆 {item}</h3>
          <p className="text-gray-400 text-sm">2024</p>
        </motion.div>
      ))}
    </div>
  </section>
);

// ================= MAIN =================
export default function App() {
  return (
    <div className="bg-black min-h-screen">
      <Sidebar />
      <Navbar />
      <About />
      <Skills />
      <Certificates />
      <ScrollTop />
    </div>
  );
}