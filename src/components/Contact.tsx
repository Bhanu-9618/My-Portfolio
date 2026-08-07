import React from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto mb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <Mail className="text-primary" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Get In Touch</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <p className="text-lg text-textMuted leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let's build something awesome together.
          </p>
          
          <div className="space-y-6">
            <a href="mailto:nipunbhanuka451@gmail.com" className="flex items-center gap-4 text-textMuted hover:text-primary transition-colors group">
              <div className="bg-surface p-4 rounded-xl group-hover:bg-primary/10 transition-colors border border-transparent group-hover:border-primary/20">
                <Mail size={24} className="text-white group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">Email</p>
                <p className="font-medium text-white group-hover:text-primary transition-colors">nipunbhanuka451@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:0741490089" className="flex items-center gap-4 text-textMuted hover:text-primary transition-colors group">
              <div className="bg-surface p-4 rounded-xl group-hover:bg-primary/10 transition-colors border border-transparent group-hover:border-primary/20">
                <Phone size={24} className="text-white group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">Phone</p>
                <p className="font-medium text-white group-hover:text-primary transition-colors">0741490089</p>
              </div>
            </a>

            <div className="flex items-center gap-4 pt-4">
              <a 
                href="https://www.linkedin.com/in/nipun-bhanuka-359187364" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-surface p-4 rounded-xl hover:bg-primary/10 text-white hover:text-primary transition-all border border-white/5 hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(56,189,248,0.2)]"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/Bhanu-9618" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-surface p-4 rounded-xl hover:bg-primary/10 text-white hover:text-primary transition-all border border-white/5 hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(56,189,248,0.2)]"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-8 hover:border-primary/20 hover:shadow-[0_0_30px_rgba(56,189,248,0.05)] transition-all duration-300"
        >
          <form action="https://formspree.io/f/your_form_id" method="POST" className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all focus:bg-surface"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all focus:bg-surface"
                placeholder="john@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows={4}
                required
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none focus:bg-surface"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-primary text-slate-900 font-bold rounded-xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-300"
            >
              Send Message
              <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
