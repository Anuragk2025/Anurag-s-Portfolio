import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

export const CurrentlyWorkingOn = () => {
  return (
    <section id="focus" className="py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-24">
          <span className="text-brand-primary font-medium tracking-[0.2em] uppercase text-xs mb-4 block">
            Current Focus
          </span>
          <h2 className="mb-8 leading-tight">Currently Working On</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
            className="p-12 rounded-[40px] border border-brand-primary/20 bg-brand-primary/5 relative overflow-hidden group"
          >
            <div className="relative z-10">
              <span className="px-3 py-1 bg-brand-primary text-white text-[10px] uppercase tracking-widest rounded-full font-bold mb-6 inline-block">
                Active Project
              </span>
              <h3 className="text-3xl font-semibold mb-6">AI-Driven Portfolio Engine</h3>
              <p className="text-lg text-text-secondary mb-10 leading-relaxed font-light font-sans max-w-md">
                Developing a modular engine that automatically generates professional 
                portfolios using LLM-based content generation and dynamic design systems.
              </p>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-2 text-sm font-medium text-brand-primary hover:underline">
                  <Github size={16} /> Repository
                </a>
              </div>
            </div>
            <div className="absolute top-1/2 right-[-10%] w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl group-hover:bg-brand-primary/20 transition-all duration-1000" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
            className="p-12 rounded-[40px] border border-neutral-100 dark:border-neutral-800/50 bg-neutral-50 dark:bg-neutral-900 group"
          >
             <span className="px-3 py-1 bg-neutral-200 dark:bg-neutral-800 text-text-secondary text-[10px] uppercase tracking-widest rounded-full font-bold mb-6 inline-block">
                Learning Focus
              </span>
              <h3 className="text-3xl font-semibold mb-6">Advanced System Architecture</h3>
              <p className="text-lg text-text-secondary mb-10 leading-relaxed font-light font-sans">
                Deep diving into microservices, event-driven architecture, and scalable 
                database sharding strategies to build enterprise-grade applications.
              </p>
              <div className="mt-auto pt-4 flex gap-3 flex-wrap">
                {['Microservices', 'System Design', 'Kafka', 'Redis'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-white dark:bg-black border border-neutral-100 dark:border-neutral-800 rounded-full text-xs font-medium text-text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
