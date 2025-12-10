import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  // Get unique categories
  const categories = ['All', ...new Set(PROJECTS.map(project => project.category))];
  
  // Filter projects based on active filter
  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-32 bg-primary relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Stories Through My Lens" 
          subtitle="Deep dives into specific themes, emotions, and creative visions."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 mt-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-accent text-black'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-24 relative">
          <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="sticky top-32 group"
            >
              <div className="relative overflow-hidden bg-[#080808] border border-white/5 rounded-2xl lg:h-[600px] flex flex-col lg:flex-row transition-all duration-500 hover:border-white/10 hover:shadow-2xl shadow-black">
                
                {/* Image Section */}
                <div className="w-full lg:w-3/5 h-[300px] lg:h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute bottom-4 left-4 bg-accent text-black text-xs font-bold px-3 py-1 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.category}
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center relative bg-[#080808]">
                    {/* Decorative Number */}
                    <span className="absolute top-4 right-6 lg:top-8 lg:right-8 font-serif text-8xl lg:text-9xl font-bold text-white/[0.03] select-none">
                        0{index + 1}
                    </span>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-[1px] bg-accent"></span>
                        <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">
                          {project.featured ? 'Featured Project' : 'Project Showcase'}
                        </span>
                    </div>

                        <h3 className="font-serif text-3xl md:text-4xl text-white mb-6 leading-tight">
                            {project.title}
                        </h3>

                        <p className="font-sans text-gray-400 text-sm md:text-base font-light leading-relaxed mb-10">
                            {project.description}
                        </p>

                        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                          <a 
                            href={`#portfolio?filter=${encodeURIComponent(project.category.toLowerCase())}`}
                            className="inline-flex items-center gap-2 group/btn"
                          >
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-accent group-hover/btn:border-accent group-hover/btn:scale-110 transition-all duration-300">
                              <ArrowUpRight className="w-5 h-5 text-white group-hover/btn:text-black transition-colors" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-white group-hover/btn:text-accent transition-colors">View More {project.category}</span>
                          </a>
                          <span className="text-xs text-gray-500">or</span>
                          <a 
                            href="#contact" 
                            className="text-xs font-bold uppercase tracking-widest text-accent hover:underline"
                          >
                            Book a Session
                          </a>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          ))}
          </AnimatePresence>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">No projects found in this category.</p>
              <button 
                onClick={() => setActiveFilter('All')}
                className="mt-4 text-accent hover:underline"
              >
                View all projects
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;