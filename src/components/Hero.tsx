import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <h2 className="text-primary font-semibold tracking-[0.2em] uppercase text-sm md:text-base flex items-center justify-center gap-2">
            <span className="w-8 h-[2px] bg-primary"></span>
            Associate Software Engineer
            <span className="w-8 h-[2px] bg-primary"></span>
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-primary/20 to-white drop-shadow-[0_0_15px_rgba(56,189,248,0.3)] pb-2">
            Nipun Bhanuka
          </h1>
          <p className="text-lg md:text-xl text-textMuted max-w-3xl mx-auto leading-relaxed">
            Highly motivated Full Stack Software Engineer and a quick learner with a solid foundation in both front-end and back-end development. I possess a strong problem-solving mindset, focused on building scalable web applications and driving innovation through high-quality software solutions. Committed to continuous growth and eager to leverage my technical expertise to contribute to impactful projects in a professional environment.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 bg-primary text-slate-900 px-8 py-3 rounded-full font-medium hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300"
          >
            View Projects
            <ArrowRight size={20} />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 bg-surface border border-white/10 text-white px-8 py-3 rounded-full font-medium hover:bg-white/5 hover:border-primary/50 transition-all duration-300"
          >
            Contact Me
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
