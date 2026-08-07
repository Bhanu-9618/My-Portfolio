import React from 'react';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <Briefcase className="text-primary" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass rounded-2xl p-8 md:p-10 transition-all hover:border-primary/30 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] duration-300"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white">Trainee Full Stack Software Engineer</h3>
            <p className="text-primary font-medium mt-1">DalecodeLabs</p>
          </div>
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/20 whitespace-nowrap w-max">
            November 2025 - June 2026
          </div>
        </div>
        
        <ul className="space-y-4 text-textMuted leading-relaxed list-disc list-outside ml-5">
          <li className="pl-2">
            <span className="text-slate-200">Engineered scalable RESTful APIs</span> using Java Spring Boot and JDBC Templates for optimized database performance.
          </li>
          <li className="pl-2">
            <span className="text-slate-200">Developed high-performance, responsive front-ends</span> using Next.js and TypeScript, ensuring seamless service integration.
          </li>
          <li className="pl-2">
            <span className="text-slate-200">Managed application deployments</span> and object storage on AWS (EC2 & S3), optimizing for high availability and system reliability.
          </li>
          <li className="pl-2">
            <span className="text-slate-200">Designed and maintained complex schemas</span> using PostgreSQL, focusing on efficient data retrieval and query optimization.
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
