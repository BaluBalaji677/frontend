import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from './ui/card';
import { aboutText } from '../data/mock';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-slate-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="text-emerald-400">Me</span>
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto"></div>
          </div>

          {/* Content Card */}
          <Card className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-sm border-slate-800 p-8 md:p-12">
            <p className="text-slate-300 text-lg leading-relaxed">
              {aboutText}
            </p>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">Java + Spring Boot</div>
                <div className="text-slate-400 text-sm">Backend Expertise</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">React</div>
                <div className="text-slate-400 text-sm">Modern Frontend</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">AI-Ready</div>
                <div className="text-slate-400 text-sm">Scalable Systems</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
