import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Copy } from "lucide-react";

export default function PortfolioPage() {
  const [typed, setTyped] = useState("");
  const phrases = ["Computer Science", "Student", "Educator"];
  const [pIndex, setPIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState("");

  // Typing effect
  useEffect(() => {
    const speed = deleting ? 40 : 110;
    const timeout = setTimeout(() => {
      const current = phrases[pIndex];
      if (!deleting) {
        setTyped(current.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 900);
        }
      } else {
        setTyped(current.slice(0, charIndex - 1));
        setCharIndex((i) => i - 1);
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setPIndex((i) => (i + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charIndex, deleting, pIndex]);

  // copy helper
  function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(text);
      setTimeout(() => setCopied("") , 1600);
    });
  }

  // reveal on scroll (simple)
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.18 }
    );
    items.forEach((i) => observer.observe(i));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#03040a] to-[#071028] text-gray-100 antialiased overflow-x-hidden">
      {/* floating glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blur-3xl opacity-30 mix-blend-screen" style={{position:'absolute', left:'5%', top:'10%', width:200, height:200, background:'radial-gradient(circle,#6c5ce7,transparent)'}} />
        <div className="blur-3xl opacity-20 mix-blend-screen" style={{position:'absolute', right:'8%', top:'30%', width:260, height:260, background:'radial-gradient(circle,#00c2ff,transparent)'}} />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        {/* Hero */}
        <section className="reveal rounded-3xl bg-white/3 backdrop-blur-md border border-white/8 p-8 mb-10 shadow-lg" style={{boxShadow:'0 10px 40px rgba(0,0,0,0.7)'}}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <motion.h1 initial={{y:-12,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}} className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Bekhruz Qudratov
              </motion.h1>

              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="mt-3 text-lg text-gray-300 flex items-center gap-3">
                <span className="text-indigo-300">|</span>
                <span className="font-medium">{` ${typed}`}</span>
                <span className="ml-1 text-indigo-300 animate-[blink_1s_steps(2,end)_infinite]">▍</span>
              </motion.div>

              <motion.p initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className="mt-4 text-gray-300 max-w-2xl leading-relaxed">
                Final-year high school student from Uzbekistan (Surkhandarya, Altinsay). I focus on computer science, communication, and community-driven teaching. I founded an English-based learning center and build small tools while learning game engines like Unity and Unreal.
              </motion.p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})} className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg hover:scale-[1.02] transition-transform">Contact</button>
                <a href="https://bekhatyper.oneapp.dev" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-transparent border border-white/10 hover:border-indigo-400 transition">Typing App</a>
              </div>
            </div>

            <motion.div initial={{scale:0.96,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.5}} className="w-full md:w-56 bg-gradient-to-br from-white/6 to-white/3 backdrop-blur-md border border-white/6 rounded-2xl p-4">
              <div className="rounded-xl overflow-hidden p-3 bg-white/2 border border-white/6">
                <h4 className="text-sm text-gray-300">Quick Highlights</h4>
                <ul className="mt-3 space-y-2 text-gray-200 text-sm">
                  <li>IELTS 6.5 • English proficiency</li>
                  <li>Founder — English-based learning center</li>
                  <li>District-level Best Debater • Governor certificate</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section className="reveal mb-8">
          <motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5}} className="rounded-3xl bg-white/4 backdrop-blur-md border border-white/6 p-8">
            <h2 className="text-2xl font-semibold mb-4">About Me</h2>
            <div className="prose prose-invert max-w-none text-gray-200">
              <p>My name is <strong>Bekhruz Qudratov</strong>, and I am a final-year high school student from Uzbekistan with a deep interest in computer science, communication, and education.</p>
              <p>I pursue a broad range of subjects — mathematics, physics, chemistry, biology, computer science, literature, and languages — which helped me think across disciplines and stay adaptable. I scored <strong>IELTS 6.5</strong> and continue improving my English to access global knowledge.</p>
              <p>I founded an <strong>English-based learning center</strong> where I teach and guide younger students. Leading this initiative taught me planning, responsibility, and how to support others' learning.</p>
              <p>I was recognized as <strong>Best Debater</strong> at the district level and received a <strong>Certificate of Appreciation from the district governor</strong> for contributions to English education in my community.</p>
              <p>In tech, I build small tools and explore engines like <strong>Unity</strong> and <strong>Unreal Engine</strong> to understand interactive systems. My projects—like a typing-speed web app—help me practice debugging, UX thinking, and iteration.</p>
              <p>Teachers describe me as efficient with limited time: balancing IELTS/SAT prep while staying active in CS and teaching. I enjoy moving from confusion to clarity and look forward to continuing this path at university.</p>
            </div>
          </motion.div>
        </section>

        {/* Achievements */}
        <section className="reveal mb-8">
          <motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5, delay:0.08}} className="rounded-3xl p-6 bg-white/4 backdrop-blur-md border border-white/6">
            <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {title: 'IELTS 6.5', desc: 'English proficiency exam result'},
                {title: 'Founder', desc: 'English-based learning center'},
                {title: 'Best Debater', desc: 'District-level competition'},
                {title: 'Governor Certificate', desc: 'Appreciation for English education'}
              ].map((a, i) => (
                <motion.article key={i} whileHover={{scale:1.02, boxShadow:'0 10px 30px rgba(99,102,241,0.12)'}} className="p-4 rounded-xl bg-white/3 border border-white/6">
                  <h3 className="font-semibold text-lg text-indigo-200">{a.title}</h3>
                  <p className="text-gray-300 mt-1">{a.desc}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section className="reveal mb-8">
          <motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5, delay:0.12}} className="rounded-3xl p-6 bg-white/4 backdrop-blur-md border border-white/6">
            <h2 className="text-2xl font-semibold mb-4">Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div whileHover={{scale:1.02}} className="rounded-xl p-4 bg-gradient-to-br from-white/6 to-white/4 border border-white/6">
                <h4 className="text-lg font-semibold">Typing-speed Test</h4>
                <p className="text-gray-300 mt-2">A web app that measures typing speed and accuracy (front-end interaction + simple tracking). Open the app to try and test WPM calculations.</p>
                <a className="mt-3 inline-block text-indigo-300 underline" href="https://bekhatyper.oneapp.dev" target="_blank" rel="noreferrer">Open Typing App</a>
              </motion.div>

              <motion.div whileHover={{scale:1.02}} className="rounded-xl p-4 bg-gradient-to-br from-white/6 to-white/4 border border-white/6">
                <h4 className="text-lg font-semibold">Unity & Unreal — Explorations</h4>
                <p className="text-gray-300 mt-2">Learning fundamentals of Unity and Unreal Engine for interactive design and simulations. These are ongoing explorations to build understanding of game systems and logic.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Contact */}
        <section id="contact" className="reveal mb-8">
          <motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5, delay:0.16}} className="rounded-3xl p-6 bg-white/4 backdrop-blur-md border border-white/6">
            <h2 className="text-2xl font-semibold mb-4">Contact</h2>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="text-indigo-300" />
                  <button onClick={() => copyText('bekhruzqudratov4@gmail.com')} className="text-gray-200 underline">bekhruzqudratov4@gmail.com</button>
                  {copied === 'bekhruzqudratov4@gmail.com' && <span className="text-sm text-green-300 ml-2">Copied</span>}
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-indigo-300" />
                  <button onClick={() => copyText('bekhruzqudratovmain@gmail.com')} className="text-gray-200 underline">bekhruzqudratovmain@gmail.com</button>
                  {copied === 'bekhruzqudratovmain@gmail.com' && <span className="text-sm text-green-300 ml-2">Copied</span>}
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="text-green-300" />
                  <span className="text-gray-200">Uzbekistan, Surkhandarya, Altinsay</span>
                </div>

                <div className="flex items-center gap-3">
                  <Copy className="text-yellow-300" />
                  <button onClick={() => copyText('https://bekhatyper.oneapp.dev')} className="text-gray-200 underline">Copy typing app link</button>
                  {copied === 'https://bekhatyper.oneapp.dev' && <span className="text-sm text-green-300 ml-2">Copied</span>}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-700/10 to-purple-700/10 rounded-xl p-4 border border-white/6">
                <p className="text-gray-300">Want to get in touch? Click any email to copy it, or open the app link.</p>
              </div>
            </div>
          </motion.div>
        </section>

        <footer className="text-center text-sm text-gray-500 mt-8">© {new Date().getFullYear()} Bekhruz Qudratov</footer>
      </main>

      <style>{`
        .reveal{opacity:0; transform: translateY(12px); transition: all 0.9s cubic-bezier(.2,.9,.3,1);}
        .reveal-visible{opacity:1; transform:none}
        @keyframes blink{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
        .animate-\[blink_1s_steps\(2,end\)_infinite\]{animation:blink 1s steps(2,end) infinite}
      `}</style>
    </div>
  );
}
