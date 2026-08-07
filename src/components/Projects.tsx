import React from 'react';
import { Rocket, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'CareShare',
    subtitle: 'Serverless Mobile Platform for Food Rescue',
    tech: ['React Native', 'AWS Lambda', 'DynamoDB', 'Serverless', 'Cognito'],
    description: [
      'Engineered highly scalable serverless backend (Lambda, API Gateway) and optimized DynamoDB NoSQL architecture.',
      'Developed strict-mode TypeScript React Native cross-platform app with modular navigation and state management.',
      'Implemented secure Cognito/JWT RBAC and a dynamic OTP physical delivery handoff protocol.'
    ],
    github: '#',
    demo: '#'
  },
  {
    title: 'LuminaLibrary',
    subtitle: 'Enterprise Library Management System',
    tech: ['Next.js', 'Spring Boot', 'MySQL', 'Zustand', 'JUnit 5'],
    description: [
      'Architected a secure Java 21 Spring Boot RESTful API with automated Cron jobs and JWT role management.',
      'Built a responsive Next.js frontend utilizing shadcn/ui and Zustand for robust state management.',
      'Achieved 76% backend test coverage using JUnit 5 and Mockito, ensuring robust system reliability.'
    ],
    github: '#',
    demo: null
  },
  {
    title: 'ChefAI',
    subtitle: 'AI-Powered Recipe Generator',
    tech: ['React', 'ASP.NET Core 8', 'Gemini API', 'PostgreSQL', 'QuestPDF'],
    description: [
      'Developed ASP.NET Core 8 RESTful API integrating Google Gemini LLM for dynamic recipe generation.',
      'Built an interactive React frontend with Tailwind CSS to formulate structured cooking instructions.',
      'Implemented stateless JWT auth and utilized QuestPDF engine for instant PDF export of saved recipes.'
    ],
    github: null,
    demo: '#'
  },
  {
    title: 'WeyGo',
    subtitle: 'Enterprise Courier & Logistics System',
    tech: ['React.js', 'Spring Boot', 'MySQL', 'Material UI', 'JWT'],
    description: [
      'Architected a robust, layered Java Spring Boot backend ensuring clear separation of concerns.',
      'Developed a highly responsive React.js frontend providing seamless user experience across devices.',
      'Implemented secure JWT user authentication and a reliable relational MySQL database architecture.'
    ],
    github: null,
    demo: null
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <Rocket className="text-primary" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            key={index} 
            className="glass rounded-2xl p-8 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:border-primary/40 duration-300 flex flex-col h-full"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
              <p className="text-primary font-medium text-sm leading-snug">{project.subtitle}</p>
            </div>
            
            <ul className="space-y-3 text-textMuted flex-grow mb-8 text-sm">
              {project.description.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0"></div>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="text-xs font-semibold bg-primary/5 text-primary px-3 py-1 rounded-full border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {project.github !== null && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-primary transition-colors">
                    <Github size={18} />
                    Code
                  </a>
                )}
                {project.demo !== null && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-primary transition-colors">
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
