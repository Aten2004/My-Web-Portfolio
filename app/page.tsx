'use client';

import React, { useState } from 'react';
import { Link } from 'react-scroll';
import {
  ExternalLink,
  Github,
  Layout,
  Trophy,
  Phone,
  Mail,
  FileVideo,
  Users,
  Menu,
  X,
  Cpu,
  AudioWaveform,
  Thermometer,
  Droplets,
  Link2,
  Headphones,
  Wrench,
} from 'lucide-react';
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaPython,
  FaJava,
  FaAws,
  FaGithub,
  FaDocker,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLine,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTypescript,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
  SiSupabase,
  SiC,
  SiCplusplus,
  SiFigma,
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiDavinciresolve,
  SiAndroidstudio,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

export default function PortfolioPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const techSkills = [
    { name: 'React.js', icon: <FaReact className="text-[#61DAFB] text-xl" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="text-white text-xl" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6] text-xl" /> },
    { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E] text-xl" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4] text-xl" /> },
    { name: 'HTML/CSS', icon: <FaHtml5 className="text-[#E34F26] text-xl" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-[#339933] text-xl" /> },
    { name: 'Express.js', icon: <SiExpress className="text-white text-xl" /> },
    { name: 'REST API', icon: <TbApi className="text-tech-blue text-xl" /> },
    { name: 'Supabase', icon: <SiSupabase className="text-[#3ECF8E] text-xl" /> },
    { name: 'Python', icon: <FaPython className="text-[#3776AB] text-xl" /> },
    { name: 'C / C++', icon: <SiCplusplus className="text-[#00599C] text-xl" /> },
    { name: 'ESP32 / IoT', icon: <Cpu className="text-tech-orange w-5 h-5" /> },
    { name: 'Java', icon: <FaJava className="text-[#007396] text-xl" /> },
    { name: 'Android Studio', icon: <SiAndroidstudio className="text-[#3DDC84] text-xl" /> },
    { name: 'AWS', icon: <FaAws className="text-[#FF9900] text-xl" /> },
    { name: 'Docker', icon: <FaDocker className="text-[#2496ED] text-xl" /> },
    { name: 'Git/GitHub', icon: <FaGithub className="text-white text-xl" /> },
    { name: 'Figma', icon: <SiFigma className="text-[#F24E1E] text-xl" /> },
    { name: 'Photoshop', icon: <SiAdobephotoshop className="text-[#31A8FF] text-xl" /> },
    { name: 'Premiere Pro', icon: <SiAdobepremierepro className="text-[#9999FF] text-xl" /> },
    { name: 'Adobe Audition', icon: <Headphones className="text-[#9999FF] w-5 h-5" /> },
    { name: 'DaVinci Resolve', icon: <SiDavinciresolve className="text-[#E27685] text-xl" /> },
  ];

  return (
    <div className="min-h-screen selection:bg-tech-orange selection:text-white relative font-sans flex flex-col">
      {/* Background Elements */}
      <div className="sci-fi-grid"></div>
      <div className="fixed top-[20%] left-[30%] w-96 h-96 bg-tech-orange/15 rounded-full blur-[100px] pointer-events-none orb-1 z-[-1]"></div>
      <div className="fixed top-[50%] right-[20%] w-80 h-80 bg-tech-blue/15 rounded-full blur-[90px] pointer-events-none orb-2 z-[-1]"></div>
      <div className="fixed bottom-[10%] left-[40%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none orb-3 z-[-1]"></div>

      {/* --- Header Bar --- */}
      <nav className="fixed w-full top-0 z-50 bg-[#0f172a]/80 backdrop-blur-lg border-b border-white/10 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-widest text-white drop-shadow-md cursor-pointer">
            PHURIT<span className="text-tech-orange">.DEV</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-xs uppercase tracking-widest font-medium text-slate-300">
            <Link to="hero" smooth={true} offset={-64} className="hover:text-tech-orange cursor-pointer transition-colors">
              About
            </Link>
            <Link to="projects" smooth={true} offset={-64} className="hover:text-tech-orange cursor-pointer transition-colors">
              Projects
            </Link>
            <Link to="achievements" smooth={true} offset={-64} className="hover:text-tech-orange cursor-pointer transition-colors">
              Experience
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-slate-300 hover:text-white transition-colors" aria-label="Toggle Menu">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`md:hidden absolute w-full bg-[#1e293b]/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-64 py-4' : 'max-h-0 py-0'
          }`}
        >
          <div className="flex flex-col px-6 space-y-4 text-sm uppercase tracking-widest font-medium text-slate-300">
            <Link to="hero" smooth={true} offset={-64} onClick={closeMenu} className="hover:text-tech-orange cursor-pointer transition-colors block py-2 border-b border-white/5">
              About
            </Link>
            <Link to="projects" smooth={true} offset={-64} onClick={closeMenu} className="hover:text-tech-blue cursor-pointer transition-colors block py-2 border-b border-white/5">
              Projects
            </Link>
            <Link to="achievements" smooth={true} offset={-64} onClick={closeMenu} className="hover:text-tech-orange cursor-pointer transition-colors block py-2">
              Experience
            </Link>
          </div>
        </div>
      </nav>

      {/* --- Hero / About Section --- */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4 md:px-6 relative pt-24 md:pt-20">
        {/* Profile Picture */}
        <div className="mb-6 relative group z-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-tech-orange to-tech-blue rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl">
            <img
              src="/Pic_Profile.jpg"
              alt="Phurit Fuengfu Profile"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full border border-tech-orange/30 bg-tech-orange/10 text-tech-orange tracking-widest text-xs font-mono mb-6 z-10 shadow-glow-orange">
          HELLO, I AM PHURIT FUENGFU
        </div>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tighter z-10 drop-shadow-xl flex justify-center items-center gap-3 whitespace-nowrap">
          <span>FULL-STACK</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-orange to-orange-300 animate-typing">
            DEVELOPER
          </span>
        </h1>

        <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base leading-relaxed z-10 mb-8 bg-[#1e293b]/60 p-5 md:p-6 rounded-2xl border border-white/10 backdrop-blur-md shadow-lg">
          นักศึกษาปี 4 วิทยาการคอมพิวเตอร์ (ภาคพิเศษ) มหาวิทยาลัยธรรมศาสตร์ ศูนย์รังสิต <br className="hidden md:block" />
          สนใจงานด้าน <strong className="text-tech-blue">Full-Stack Development, UX/UI</strong> และระบบอัตโนมัติ / AI
          มีประสบการณ์พัฒนาเว็บแอปพลิเคชัน เชื่อมต่อฐานข้อมูลบน Cloud รวมถึงงานด้านฮาร์ดแวร์ IoT และระบบประมวลผลเสียง
          โดยให้ความสำคัญกับการออกแบบอย่างเป็นระบบ การทดสอบ และการแก้ปัญหาหน้างานจริงครับ
        </p>

        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 z-10 w-full sm:w-auto">
          <a
            href="tel:0822543704"
            className="flex items-center justify-center gap-2 text-sm text-slate-200 hover:text-tech-orange transition-colors bg-white/5 px-5 py-3 rounded-xl border border-white/10 hover:bg-white/10"
          >
            <Phone size={18} /> 082-254-3704
          </a>
          <a
            href="mailto:aten8824@gmail.com"
            className="flex items-center justify-center gap-2 text-sm text-slate-200 hover:text-tech-blue transition-colors bg-white/5 px-5 py-3 rounded-xl border border-white/10 hover:bg-white/10"
          >
            <Mail size={18} /> aten8824@gmail.com
          </a>
          <a
            href="https://linktr.ee/Phurit_200"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 text-sm text-slate-200 hover:text-emerald-400 transition-colors bg-white/5 px-5 py-3 rounded-xl border border-white/10 hover:bg-white/10"
          >
            <Link2 size={18} /> Linktree
          </a>
          <a
            href="https://github.com/Aten2004"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 text-sm text-slate-200 hover:text-white transition-colors bg-white/5 px-5 py-3 rounded-xl border border-white/10 hover:bg-white/10"
          >
            <Github size={18} /> GitHub
          </a>
        </div>

        {/* Core Skills */}
        <div className="w-full max-w-5xl z-10 mt-2">
          <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-6 font-semibold">Technical Arsenal</h3>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {techSkills.map((skill) => (
              <div
                key={skill.name}
                className="group flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 bg-[#1e293b]/80 border border-white/10 rounded-lg hover:border-tech-blue/50 transition-all cursor-default hover:shadow-glow-blue hover:-translate-y-1 duration-300 backdrop-blur-md"
              >
                {skill.icon}
                <span className="text-[10px] md:text-xs text-slate-300 group-hover:text-white font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24 relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-12 flex items-center gap-3">
          <Layout className="text-tech-orange" /> FEATURED PROJECTS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* NEW Project 1: A.X.O.N. Improviso (Senior Project) */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-tech-orange/50 transition-all duration-500 hover:shadow-glow-orange flex flex-col relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-orange/0 via-tech-orange to-tech-orange/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Visual Header (สามารถเปลี่ยนเป็น <img src="/AXON_Improviso.png" ... /> ได้เมื่อเพิ่มรูปใน public/) */}
            <div className="h-48 md:h-56 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-orange-950/40 relative overflow-hidden flex flex-col items-center justify-center border-b border-white/10 p-6 text-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.4)_0%,_transparent_70%)]"></div>
              <div className="w-14 h-14 rounded-2xl bg-tech-orange/15 border border-tech-orange/40 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500 shadow-glow-orange">
                <AudioWaveform className="w-8 h-8 text-tech-orange" />
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-tech-orange/90">Senior Project • Audio Engine</span>
              <span className="text-lg font-extrabold tracking-wider text-white mt-1">A.X.O.N. IMPROVISO</span>
              <div className="flex gap-2 mt-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">7-Stem Separation</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">HPCP / Tonnetz</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">DTW Sync</span>
              </div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl md:text-2xl font-bold text-white">A.X.O.N. Improviso</h3>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase bg-tech-orange/15 text-tech-orange border border-tech-orange/30">
                  Senior Project
                </span>
              </div>
              <p className="text-xs text-tech-orange mb-4 font-mono uppercase tracking-widest flex items-center gap-2 flex-wrap">
                <SiNextdotjs /> Next.js • <SiTypescript /> TypeScript • <FaPython /> Python (Librosa / SciPy) • <SiSupabase /> Supabase
              </p>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                แพลตฟอร์มวิเคราะห์การซ้อมดนตรีสำหรับวงดนตรี พัฒนาร่วมกับเพื่อน โดยรับผิดชอบฝั่งระบบหลังบ้านและ Audio Processing Engine ตั้งแต่การแยกแทร็กเสียง 7 แทร็ก การตรวจจับคีย์เพลง ไปจนถึงการหาจุดผิดพลาดของจังหวะและคอร์ด (Smart Highlights)
              </p>
              <div className="bg-slate-950/50 border border-white/5 rounded-xl p-3.5 mb-6 text-xs text-slate-300 space-y-1.5 flex-1">
                <div className="text-tech-orange font-mono uppercase tracking-wider text-[10px] flex items-center gap-1.5 mb-1">
                  <Wrench size={12} /> Key Problem Solving
                </div>
                <p>• ทดลองเปรียบเทียบไลบรารีและอัลกอริทึมตรวจจับคีย์บนชุดข้อมูล ~30 เพลง เพื่อคัดเลือกแนวทางที่แม่นยำที่สุด (Tonnetz / HPCP)</p>
                <p>• ปรับแต่งขั้นตอนการแยกสัญญาณเสียง (HPSS + Mid-Side) และใช้ FFT + Bounded DTW เพื่อเพิ่มความแม่นยำในการวิเคราะห์จังหวะ</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href="https://axon-improviso.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-tech-orange bg-tech-orange/10 px-5 py-2.5 rounded-lg hover:bg-tech-orange/20 hover:text-white transition-colors uppercase tracking-widest font-bold border border-tech-orange/20"
                >
                  <ExternalLink size={14} /> Live View
                </a>
                <a
                  href="https://github.com/Aten2004/axon-improviso"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-slate-200 font-bold uppercase tracking-widest hover:text-white transition-colors bg-white/5 px-4 py-2.5 rounded-lg border border-white/10"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          </div>

          {/* NEW Project 2: Smart AC & Room Climate Controller */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-tech-blue/50 transition-all duration-500 hover:shadow-glow-blue flex flex-col relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-blue/0 via-tech-blue to-tech-blue/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Visual Header (สามารถเปลี่ยนเป็น <img src="/Smart_AC.png" ... /> ได้เมื่อเพิ่มรูปใน public/) */}
            <div className="h-48 md:h-56 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-sky-950/40 relative overflow-hidden flex flex-col items-center justify-center border-b border-white/10 p-6 text-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.4)_0%,_transparent_70%)]"></div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-tech-blue/15 border border-tech-blue/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Cpu className="w-6 h-6 text-tech-blue" />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-amber-400" />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-tech-blue/90">IoT • Full-Stack Web App</span>
              <span className="text-lg font-extrabold tracking-wider text-white mt-1">SMART AC & CLIMATE HUB</span>
              <div className="flex gap-2 mt-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">ESP32 + DHT22</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">IR Control</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">Sleep Analytics</span>
              </div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl md:text-2xl font-bold text-white">Smart AC & Climate Controller</h3>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase bg-tech-blue/15 text-tech-blue border border-tech-blue/30">
                  IoT + Web
                </span>
              </div>
              <p className="text-xs text-tech-blue mb-4 font-mono uppercase tracking-widest flex items-center gap-2 flex-wrap">
                <FaReact /> React • <SiTypescript /> TypeScript • <SiSupabase /> Supabase • ESP32 (C++)
              </p>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                เว็บแอปพลิเคชันควบคุมแอร์และติดตามสภาพอากาศในห้องแบบเรียลไทม์ เชื่อมต่อบอร์ด ESP32, เซนเซอร์วัดความชื้น/อุณหภูมิ DHT22 และฐานข้อมูล Supabase พร้อมระบบควบคุมความชื้นอัตโนมัติ (Predictive Climate) และการบันทึกสถิติการนอน
              </p>
              <div className="bg-slate-950/50 border border-white/5 rounded-xl p-3.5 mb-6 text-xs text-slate-300 space-y-1.5 flex-1">
                <div className="text-tech-blue font-mono uppercase tracking-wider text-[10px] flex items-center gap-1.5 mb-1">
                  <Wrench size={12} /> Key Problem Solving
                </div>
                <p>• แก้ปัญหาตัวส่ง IR ชุดแรกกำลังส่งอ่อนจนยิงไม่ถึงแอร์ โดยทดสอบและเปลี่ยนเป็นฮาร์ดแวร์ส่งสัญญาณ IR ที่มีระยะไกลและเสถียรขึ้น</p>
                <p>• แก้ปัญหาบอร์ดทำงานรวนจากการอัปโหลดข้อมูลถี่เกินไป โดยปรับรอบการส่งข้อมูลต่อนาทีให้เหมาะสมเพื่อลดภาระ RAM และเพิ่มความเสถียร</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href="https://smart-ac-controller.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-tech-blue bg-tech-blue/10 px-5 py-2.5 rounded-lg hover:bg-tech-blue/20 hover:text-white transition-colors uppercase tracking-widest font-bold border border-tech-blue/20"
                >
                  <ExternalLink size={14} /> Live View
                </a>
                <a
                  href="https://github.com/Aten2004/smart-ac-controller"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-slate-200 font-bold uppercase tracking-widest hover:text-white transition-colors bg-white/5 px-4 py-2.5 rounded-lg border border-white/10"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: TU Secure Lost & Found */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-500 lg:col-span-2 flex flex-col md:flex-row">
            <div className="md:w-2/5 h-48 md:h-auto bg-black/30 relative overflow-hidden flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
              <img
                src="/TU_Lost_&_Found.png"
                alt="TU Secure Lost & Found"
                className="w-full h-full object-cover object-left-top opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl md:text-2xl font-bold text-white">TU Secure Lost & Found</h3>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase bg-white/10 text-slate-200 border border-white/15">
                  TU Security Collab
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-mono uppercase tracking-widest flex items-center gap-2 flex-wrap">
                <FaHtml5 className="text-[#E34F26] text-sm" /> HTML/JS • <FaAws className="text-[#FF9900] text-sm" /> AWS Lambda / DynamoDB •{' '}
                <FaPython className="text-[#3776AB] text-sm" /> Python
              </p>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed flex-1">
                ระบบรับแจ้งและติดตามของหายภายในมหาวิทยาลัย พัฒนาร่วมกับศูนย์รักษาความปลอดภัย มธ. ศูนย์รังสิต ออกแบบโครงสร้างฐานข้อมูลบน AWS DynamoDB และพัฒนา API ด้วย Python ผ่าน AWS Lambda เชื่อมต่อกับหน้า Admin Dashboard เพื่อรองรับการทำงานแบบ CRUD และจัดหมวดหมู่สิ่งของให้เจ้าหน้าที่ใช้งานได้อย่างสะดวก
              </p>
              <div className="mt-auto">
                <a
                  href="https://found-form.vercel.app/Frontend/admin.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-white bg-white/10 px-5 py-2.5 rounded-lg hover:bg-white/20 transition-colors uppercase tracking-widest font-bold border border-white/10"
                >
                  <ExternalLink size={14} /> AWS Connected Form
                </a>
              </div>
            </div>
          </div>

          {/* Project 4: Any AI Caller */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-tech-orange/50 transition-all duration-500 hover:shadow-glow-orange flex flex-col relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-orange/0 via-tech-orange to-tech-orange/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="h-48 md:h-56 bg-black/30 relative overflow-hidden flex items-center justify-center border-b border-white/10">
              <img
                src="/AI_Agent_Admin.png"
                alt="AI Agent Admin Dashboard"
                className="w-full h-full object-cover object-top opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Any AI Caller</h3>
              <p className="text-xs text-tech-orange mb-4 font-mono uppercase tracking-widest">AI Agent Call Center • RAG & Voice</p>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed flex-1">
                ระบบ AI Call Center อัจฉริยะที่พัฒนาร่วมกับทีมในมหาวิทยาลัย รับผิดชอบออกแบบ UX/UI หน้า Admin Dashboard ทั้งหมด เชื่อมต่อ Backend CRUD API ดึงประวัติการโทรและการจัดการเอกสารความรู้ (RAG) รวมถึงแสดงผลสถานะ AI Agent ให้ผู้ดูแลจัดการระบบได้อย่างลื่นไหล
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1.5 bg-white/5 rounded-lg text-[10px] md:text-xs text-slate-400 font-mono border border-white/10">
                  Status: Local Host / UI Showcase
                </span>
              </div>
            </div>
          </div>

          {/* Project 5: Trading Journal */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-tech-blue/50 transition-all duration-500 hover:shadow-glow-blue flex flex-col relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-blue/0 via-tech-blue to-tech-blue/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="h-48 md:h-56 bg-black/30 relative overflow-hidden flex items-center justify-center border-b border-white/10">
              <img
                src="/Trading_Journal_Interface.png"
                alt="Trading Journal Interface"
                className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Trading Journal</h3>
              <p className="text-xs text-tech-blue mb-4 font-mono uppercase tracking-widest flex items-center gap-2">
                <FaReact /> React • Full-Stack Analytics
              </p>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed flex-1">
                แพลตฟอร์มบันทึกและวิเคราะห์สถิติการเทรดทองคำ สร้างกราฟวิเคราะห์ช่วงเวลาและสไตล์การเทรดที่ทำกำไรได้ดีที่สุด พร้อมดึงฟีดข่าวตลาดและฟีเจอร์คำนวณการถอนเงิน/ประเมินภาษี รองรับการใช้งาน Responsive เต็มรูปแบบ
              </p>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href="https://trading-journal-git-main-aten2004s-projects.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-tech-blue bg-tech-blue/10 px-5 py-2.5 rounded-lg hover:bg-tech-blue/20 hover:text-white transition-colors uppercase tracking-widest font-bold border border-tech-blue/20"
                >
                  <ExternalLink size={14} /> Live View
                </a>
                <a
                  href="https://github.com/Aten2004/Trading-Journal.git"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-slate-200 font-bold uppercase tracking-widest hover:text-white transition-colors bg-white/5 px-4 py-2.5 rounded-lg border border-white/10"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 6: BioLog */}
          <div className="group bg-[#1e293b]/70 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-tech-blue/50 transition-all duration-500 lg:col-span-2 flex flex-col md:flex-row hover:shadow-glow-blue relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-blue/0 via-tech-blue to-tech-blue/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="md:w-2/5 h-48 md:h-auto bg-black/30 relative overflow-hidden flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
              <img
                src="/BioLog_Web.png"
                alt="BioLog Web Interface"
                className="w-full h-full object-cover object-left-top opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">BioLog</h3>
              <p className="text-xs text-tech-blue mb-4 font-mono uppercase tracking-widest flex items-center gap-2 flex-wrap">
                <FaReact className="text-[#61DAFB] text-sm" /> React • <SiNextdotjs className="text-white text-sm" /> Next.js •{' '}
                <SiSupabase className="text-[#3ECF8E] text-sm" /> Supabase
              </p>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed flex-1">
                เว็บแอปพลิเคชันสำหรับบันทึกสถิติสุขภาพและโภชนาการส่วนตัว (น้ำหนัก การนอน การกิน การออกกำลังกาย และ BMI) เชื่อมต่อฐานข้อมูล Supabase แบบเรียลไทม์และ Deploy บน Vercel เพื่อให้ตอบโจทย์การใช้งานจริงในชีวิตประจำวัน
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  href="https://bio-log-tau.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-tech-blue bg-tech-blue/10 px-5 py-2.5 rounded-lg hover:bg-tech-blue/20 hover:text-white transition-colors uppercase tracking-widest font-bold border border-tech-blue/20"
                >
                  <ExternalLink size={14} /> Live View
                </a>
                <a
                  href="https://github.com/Aten2004/BioLog.git"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-full sm:w-auto gap-2 text-xs text-slate-200 font-bold uppercase tracking-widest hover:text-white transition-colors bg-white/5 px-4 py-2.5 rounded-lg border border-white/10"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Achievements & Experience Section --- */}
      <section id="achievements" className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24 border-t border-white/10 relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-12 flex items-center gap-3">
          <Trophy className="text-tech-blue" /> EXPERIENCE & ACHIEVEMENTS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Achievement 1 */}
          <div className="p-6 md:p-8 border border-white/10 bg-[#1e293b]/70 backdrop-blur-md rounded-2xl relative overflow-hidden group hover:border-tech-blue/50 transition-colors hover:-translate-y-1 duration-300 shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-tech-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            <h3 className="text-lg font-bold text-white mb-2">Learn Lab Power 2025</h3>
            <p className="text-tech-blue text-xs font-mono mb-4 uppercase tracking-widest bg-tech-blue/10 inline-block px-3 py-1 rounded-md">
              Top 38 Finalists
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              แข่งขันในหัวข้อ AI Health Hub of ASEAN รับหน้าที่ค้นคว้าและรวบรวมข้อมูลค่ารักษาพยาบาลระหว่างประเทศเพื่อสนับสนุนการทำงานของโซลูชัน และร่วมนำเสนอผลงานในรอบ Final Pitching
            </p>
          </div>

          {/* Experience 1 */}
          <div className="p-6 md:p-8 border border-white/10 bg-[#1e293b]/70 backdrop-blur-md rounded-2xl relative overflow-hidden group hover:border-tech-orange/50 transition-colors hover:-translate-y-1 duration-300 shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-tech-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Users size={18} className="text-tech-orange" /> First Meet Event
            </h3>
            <p className="text-tech-orange text-xs font-mono mb-4 uppercase tracking-widest bg-tech-orange/10 inline-block px-3 py-1 rounded-md">
              TU Faculty of Science
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Staff บริหารจัดการฐานกิจกรรมและสันทนาการ พัฒนาทักษะด้าน Event Organization การประสานงาน และการสื่อสารกับนักศึกษาใหม่
            </p>
          </div>

          {/* Achievement 2 */}
          <div className="p-6 md:p-8 border border-white/10 bg-[#1e293b]/70 backdrop-blur-md rounded-2xl relative overflow-hidden group hover:border-slate-400/50 transition-colors hover:-translate-y-1 duration-300 shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <FileVideo size={18} /> Short Film Competition
            </h3>
            <p className="text-slate-300 text-xs font-mono mb-4 uppercase tracking-widest bg-white/10 inline-block px-3 py-1 rounded-md">
              3rd Place Award
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              ร่วมกับทีมเพื่อนในการเขียนบท กำกับ และตัดต่อหนังสั้น พัฒนาทักษะการวางแผนงานเป็นระบบ (Project Planning) การทำงานเป็นทีม และ Video Production
            </p>
          </div>
        </div>
      </section>

      {/* --- Footer Section --- */}
      <footer className="py-12 border-t border-white/10 bg-[#0f172a]/80 backdrop-blur-md relative z-10 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
          <h3 className="text-white text-sm font-bold tracking-widest mb-6">CONNECT WITH ME</h3>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a
              href="https://www.facebook.com/fuengfu.phurit/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-[#1877F2] hover:-translate-y-1 hover:scale-110 transition-all duration-300 drop-shadow-md"
            >
              <FaFacebook size={26} />
            </a>
            <a
              href="https://www.instagram.com/phurit_14/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-[#E4405F] hover:-translate-y-1 hover:scale-110 transition-all duration-300 drop-shadow-md"
            >
              <FaInstagram size={26} />
            </a>
            <a
              href="https://www.youtube.com/@saffstudio9583"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-[#FF0000] hover:-translate-y-1 hover:scale-110 transition-all duration-300 drop-shadow-md"
            >
              <FaYoutube size={26} />
            </a>
            <a
              href="https://line.me/ti/p/~aten14444"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-[#00C300] hover:-translate-y-1 hover:scale-110 transition-all duration-300 drop-shadow-md"
            >
              <FaLine size={26} />
            </a>
            <a
              href="https://github.com/Aten2004"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 drop-shadow-md"
            >
              <FaGithub size={26} />
            </a>
          </div>

          {/* Copyright & Tech Stack */}
          <div className="w-16 h-[1px] bg-white/20 mb-8"></div>
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest text-center leading-relaxed">
            © 2026 Phurit Fuengfu. All rights reserved. <br />
            <span className="text-tech-blue/60">Built with React, Next.js & Tailwind CSS</span>
          </p>
        </div>
      </footer>
    </div>
  );
}