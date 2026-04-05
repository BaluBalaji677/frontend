import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Card } from './ui/card';
import { skills } from '../data/mock';

const SkillCard = ({ category, items, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Map icon names to actual icon components
  const getIcon = (iconName) => {
    const iconMap = {
      'coffee': Icons.Coffee,
      'code': Icons.Code,
      'code-2': Icons.Code2,
      'database': Icons.Database,
      'layout': Icons.Layout,
      'file-code': Icons.FileCode,
      'palette': Icons.Palette,
      'paintbrush': Icons.Paintbrush,
      'server': Icons.Server,
      'flask-conical': Icons.FlaskConical,
      'api': Icons.Layers,
      'git-branch': Icons.GitBranch,
      'send': Icons.Send
    };
    return iconMap[iconName] || Icons.Code;
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="bg-slate-900/50 backdrop-blur-sm border-slate-800 p-6 h-full hover:border-emerald-500/50 transition-all duration-300">
        <h3 className="text-xl font-semibold text-white mb-6">{category}</h3>
        <div className="grid grid-cols-2 gap-4">
          {items.map((skill, index) => {
            const IconComponent = getIcon(skill.icon);
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: delay + index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors duration-200"
              >
                <IconComponent className="text-emerald-400" size={20} />
                <span className="text-slate-300 text-sm">{skill.name}</span>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-emerald-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCard category="Languages" items={skills.languages} delay={0.1} />
          <SkillCard category="Frontend" items={skills.frontend} delay={0.2} />
          <SkillCard category="Backend" items={skills.backend} delay={0.3} />
          <SkillCard category="Tools" items={skills.tools} delay={0.4} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
