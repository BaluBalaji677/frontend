import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Card } from './ui/card';
import { highlights } from '../data/mock';

const HighlightCard = ({ highlight, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Map icon names to actual icon components
  const getIcon = (iconName) => {
    const iconMap = {
      'brain': Icons.BrainCircuit,
      'layers': Icons.Layers,
      'target': Icons.Target,
      'code': Icons.Code
    };
    return iconMap[iconName] || Icons.Star;
  };

  const IconComponent = getIcon(highlight.icon);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="bg-slate-900/50 backdrop-blur-sm border-slate-800 p-6 h-full hover:border-emerald-500/50 transition-all duration-300 group">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors duration-300">
            <IconComponent className="text-emerald-400" size={32} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-3">
            {highlight.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {highlight.description}
          </p>
        </div>
      </Card>
    </motion.div>
  );
};

const Highlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="highlights" className="py-20 bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Work <span className="text-emerald-400">With Me</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Combining technical expertise with practical problem-solving
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <HighlightCard key={index} highlight={highlight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
