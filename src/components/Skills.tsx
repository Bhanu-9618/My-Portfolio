import React from 'react';
import { Code2, Server, Database, Cloud, ShieldCheck, Layers, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code2 className="text-primary" size={24} />,
    skills: ['Java', 'JavaScript', 'TypeScript', 'C#']
  },
  {
    title: 'Front-End Development',
    icon: <Terminal className="text-primary" size={24} />,
    skills: ['React.js', 'Next.js', 'React Native', 'Tailwind CSS', 'shadcn/ui', 'Zustand', 'HTML5']
  },
  {
    title: 'Back-End Development',
    icon: <Server className="text-primary" size={24} />,
    skills: ['Spring Boot', 'Node.js', 'Serverless Framework', 'ASP.NET Core 8', 'Hibernate/JPA', 'JDBC Templates', 'RESTful API']
  },
  {
    title: 'Databases',
    icon: <Database className="text-primary" size={24} />,
    skills: ['MySQL', 'PostgreSQL', 'DynamoDB', 'Schema Optimization']
  },
  {
    title: 'Architectures',
    icon: <Layers className="text-primary" size={24} />,
    skills: ['MVC', 'Layered Architecture', 'Serverless Architecture']
  },
  {
    title: 'Security & Testing',
    icon: <ShieldCheck className="text-primary" size={24} />,
    skills: ['Spring Security', 'JWT', 'RBAC', 'JUnit 5', 'Mockito', 'JaCoCo']
  },
  {
    title: 'Cloud Platforms',
    icon: <Cloud className="text-primary" size={24} />,
    skills: ['AWS (EC2, Lambda, S3, Cognito)', 'Vercel', 'Render']
  },
  {
    title: 'Tools & Version Control',
    icon: <Terminal className="text-primary" size={24} />,
    skills: ['Git / GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'DBeaver']
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <Code2 className="text-primary" size={32} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Skills</h2>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            className="glass rounded-2xl p-6 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:border-primary/40 duration-300 group"
          >
            <div className="bg-surface w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
              {category.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-4 leading-tight">{category.title}</h3>
            <ul className="space-y-2 text-textMuted text-sm">
              {category.skills.map((skill, sIdx) => (
                <li key={sIdx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0"></div>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
