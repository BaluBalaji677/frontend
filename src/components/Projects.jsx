import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { projects } from '../data/mock';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const displayedFeatures = showAllFeatures 
    ? project.features 
    : project.features.slice(0, 3);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="bg-slate-900/50 backdrop-blur-sm border-slate-800 overflow-hidden h-full flex flex-col hover:border-emerald-500/50 transition-all duration-300 group">
        {/* Project Image */}
        <div className="relative h-48 overflow-hidden bg-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        </div>

        {/* Project Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-sm mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Features */}
          <div className="mb-4 flex-1">
            <h4 className="text-sm font-semibold text-slate-300 mb-2">Key Features:</h4>
            <ul className="space-y-2">
              {displayedFeatures.map((feature, idx) => (
                <li key={idx} className="text-slate-400 text-xs flex items-start gap-2">
                  <span className="text-emerald-400 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            {project.features.length > 3 && (
              <button
                onClick={() => setShowAllFeatures(!showAllFeatures)}
                className="text-emerald-400 text-xs mt-2 flex items-center gap-1 hover:text-emerald-300 transition-colors"
              >
                {showAllFeatures ? (
                  <>
                    Show Less <ChevronUp size={14} />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown size={14} />
                  </>
                )}
              </button>
            )}
          </div>

          {/* GitHub Link */}
          <Button
            variant="outline"
            className="w-full border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 group/btn"
            onClick={() => window.open(project.github, '_blank')}
          >
            <Github size={16} className="mr-2" />
            View on GitHub
            <ExternalLink size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 bg-slate-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-emerald-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A showcase of my recent work in full-stack development, machine learning, and UI/UX design
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
