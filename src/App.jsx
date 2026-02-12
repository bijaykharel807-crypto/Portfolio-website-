
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThreeDBackground from './components/ThreeDBackground.jsx';
import { PROJECTS, SKILLS, EXPERIENCES } from './constants.js';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen">
      <ThreeDBackground />
      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter"
          >
            BIJAY<span className="text-blue-500">.</span>
          </motion.div>
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${activeSection === item.toLowerCase() ? 'text-blue-500' : 'text-gray-400'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <motion.a
            href="mailto:bijaykharel807@gmail.com"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            Hire Me
          </motion.a>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex items-center pt-20 px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-500 font-semibold tracking-widest uppercase mb-4">Front-End Developer</h2>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tight">
              BIJAY <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">KHAREL</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
              Crafting high-performance, visually immersive web experiences with React and advanced animations.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollTo('projects')}
                className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-blue-500 hover:text-white transition-all transform hover:-translate-y-1"
              >
                View Work
              </button>
              <div className="flex items-center space-x-6 px-4">
                <a href="https://github.com/bijaykharel807-crypto" target="_blank" className="text-2xl text-gray-500 hover:text-white transition-colors"><i className="fab fa-github"></i></a>
                <a href="https://www.linkedin.com/in/bijay-kharel-9b5740384/" target="_blank" className="text-2xl text-gray-500 hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-blue-500 blur-[150px] opacity-20 rounded-full animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop" 
              alt="Workspace"
              className="relative z-10 rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl border border-white/10"
            />
          </motion.div>
        </div>
      </section>

      <section id="about" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-4xl font-bold mb-8">Professional Summary</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Motivated Front-End Developer with professional Web Design training from Broadway Infosys. I specialize in building responsive, visually compelling websites with a focus on high-impact user experiences.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Proficient in modern web technologies including React.js, Vite, and Vercel. I bring creative design skills and a problem-solving mindset to every project I undertake.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-blue-500 text-3xl font-bold mb-1">113+</div>
                  <div className="text-sm text-gray-400">Training Hours</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-blue-500 text-3xl font-bold mb-1">3+</div>
                  <div className="text-sm text-gray-400">Major Projects</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-black/40 p-8 rounded-2xl border border-white/10">
                <h4 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fas fa-graduation-cap text-blue-500 mr-3"></i> Education
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="font-semibold">+2 Management</div>
                    <div className="text-sm text-gray-400">National Integrated College | NEB 2025 | Grade: B</div>
                  </div>
                  <div>
                    <div className="font-semibold">SLC</div>
                    <div className="text-sm text-gray-400">Kathmandu English School | 2023 | Grade: B</div>
                  </div>
                </div>
              </div>
              <div className="bg-black/40 p-8 rounded-2xl border border-white/10">
                <h4 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fas fa-certificate text-blue-500 mr-3"></i> Trainings
                </h4>
                <div className="font-semibold">Web Design</div>
                <div className="text-sm text-gray-400">Broadway Infosys (29 Jul 2025 – 12 Oct 2025)</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Technical Stack
          </motion.h3>
          <p className="text-gray-400 max-w-2xl mx-auto">Mastering the modern web tools to build scalable and beautiful applications.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {['core', 'tools', 'soft'].map((cat) => (
            <div key={cat} className="space-y-6">
              <h4 className="text-xl font-bold uppercase tracking-widest text-blue-500 border-b border-white/10 pb-4">
                {cat === 'core' ? 'Frontend Core' : cat === 'tools' ? 'Tools & Deploy' : 'Human Skills'}
              </h4>
              <div className="space-y-4">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-xs text-blue-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div>
              <h3 className="text-4xl md:text-6xl font-black mb-6">Featured Projects</h3>
              <p className="text-gray-400 text-lg max-w-xl">A selection of my recent works where design meets functionality.</p>
            </div>
            <a href="https://github.com/bijaykharel807-crypto" target="_blank" className="mt-8 md:mt-0 text-blue-500 hover:text-white transition-colors font-bold flex items-center">
              View All on GitHub <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-24">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
              >
                <div className="w-full lg:w-1/2 relative group">
                  <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl z-10"></div>
                  <img src={project.image} alt={project.title} className="rounded-3xl w-full shadow-2xl object-cover h-[400px]" />
                  <div className="absolute bottom-6 left-6 right-6 z-20 flex gap-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                    <a href={project.live} target="_blank" className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-blue-500 hover:text-white transition-colors">Live Demo</a>
                    <a href={project.github} target="_blank" className="bg-black/80 backdrop-blur text-white px-6 py-2 rounded-lg font-bold border border-white/20 hover:bg-white hover:text-black transition-colors">Code</a>
                  </div>
                </div>
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => <span key={t} className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">{t}</span>)}
                  </div>
                  <h4 className="text-4xl font-bold">{project.title}</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">{project.description}</p>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-sm font-bold text-white mb-2 uppercase tracking-widest text-blue-500">Outcome</div>
                    <p className="text-gray-300 italic">"{project.outcome}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          {EXPERIENCES.length > 0 && (
            <>
              <h3 className="text-4xl font-black mb-16 text-center">Work Experience</h3>
              <div className="space-y-12">
                {EXPERIENCES.map((exp, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l-2 border-blue-500/30"
                  >
                    <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                      <div>
                        <h4 className="text-2xl font-bold">{exp.role}</h4>
                        <div className="text-blue-400 font-semibold">{exp.company}</div>
                      </div>
                      <div className="text-gray-500 text-sm font-medium mt-2 md:mt-0">{exp.period}</div>
                    </div>
                    <ul className="space-y-3">
                      {exp.points.map((p, j) => (
                        <li key={j} className="text-gray-400 flex items-start">
                          <i className="fas fa-check text-blue-500 mt-1.5 mr-3 text-xs"></i>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </>
          )}
          
          <div className={`${EXPERIENCES.length > 0 ? 'mt-24' : ''} p-10 bg-gradient-to-br from-blue-900/20 to-transparent rounded-3xl border border-blue-500/20`}>
            <h4 className="text-2xl font-bold mb-6">Languages</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="font-bold">Nepali</div>
                <div className="text-blue-400">Native</div>
              </div>
              <div>
                <div className="font-bold">English</div>
                <div className="text-blue-400">Fluent</div>
              </div>
              <div>
                <div className="font-bold">Hindi</div>
                <div className="text-blue-400">Good</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h3 className="text-4xl md:text-6xl font-black mb-8">Get In Touch</h3>
              <p className="text-gray-400 text-xl mb-12">I'm currently looking for new opportunities. My inbox is always open.</p>
              <div className="space-y-8">
                <div className="flex items-center space-x-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Email</div>
                    <a href="mailto:bijaykharel807@gmail.com" className="text-xl hover:text-blue-400 transition-colors">bijaykharel807@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center space-x-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Phone</div>
                    <a href="tel:+9779745616924" className="text-xl hover:text-blue-400 transition-colors">+977-9745616924</a>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-black/60 p-10 rounded-3xl border border-white/10 backdrop-blur-xl"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Message</label>
                  <textarea rows={6} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all transform active:scale-95 shadow-lg shadow-blue-500/20">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-xl font-bold tracking-tighter">BIJAY<span className="text-blue-500">.</span></div>
          <div className="text-gray-500 text-sm font-medium">© 2025 Bijay Kharel. All rights reserved. Built with React & Three.js</div>
          <div className="flex space-x-6">
            <a href="https://github.com/bijaykharel807-crypto" target="_blank" className="text-gray-500 hover:text-white transition-colors"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/bijay-kharel-9b5740384/" target="_blank" className="text-gray-500 hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
