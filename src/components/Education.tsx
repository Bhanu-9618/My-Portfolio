import React from 'react';
import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <GraduationCap className="text-primary" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Education</h2>
      </motion.div>

      <div className="space-y-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-8 transition-all hover:border-primary/30 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] group"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                Diploma in Software Engineering
              </h3>
              <p className="text-textMuted font-medium mt-1">Institute of Computer and Engineering Technology (ICET)</p>
            </div>
            <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/20 whitespace-nowrap w-max">
              2025 - 2026
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-2xl p-8 transition-all hover:border-primary/30 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] group"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                Advanced Level (Physical Science Stream)
              </h3>
              <p className="text-textMuted font-medium mt-1">Mahinda Rajapaksha College - Homagama</p>
            </div>
            <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/20 whitespace-nowrap w-max">
              2020 - 2023
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
