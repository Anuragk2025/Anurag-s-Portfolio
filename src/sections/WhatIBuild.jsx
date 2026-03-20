import { motion } from 'framer-motion';
import { Box, Code2, Cpu } from 'lucide-react';

export const WhatIBuild = () => {
  const categories = [
    {
      icon: <Box size={32} className="text-brand-primary" />,
      title: "Full-stack Applications",
      desc: "Architecting end-to-end solutions with robust backends and highly interactive frontends. Focused on scalability and performance."
    },
    {
      icon: <Code2 size={32} className="text-brand-primary" />,
      title: "Interactive UI Experiences",
      desc: "Crafting immersive, high-performance interfaces using modern animation libraries and responsive design principles."
    },
    {
      icon: <Cpu size={32} className="text-brand-primary" />,
      title: "AI-Powered Tools",
      desc: "Integrating machine learning and LLM capabilities into web applications to solve complex user problems."
    }
  ];

  return (
    <section id="what-i-build" className="py-32 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-24">
          <span className="text-brand-primary font-medium tracking-[0.2em] uppercase text-xs mb-4 block">
            Specialization
          </span>
          <h2 className="mb-8 leading-tight">What I Build</h2>
          <p className="max-w-2xl text-text-secondary leading-relaxed font-light font-sans text-lg">
            I specialize in bridging the gap between complex backend systems 
            and pixel-perfect user interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-10 rounded-[40px] border border-neutral-100 dark:border-neutral-800/50 bg-white dark:bg-black group hover:shadow-2xl hover:shadow-brand-primary/5 transition-all duration-700"
            >
              <div className="mb-10 w-16 h-16 flex items-center justify-center rounded-2xl bg-neutral-50 dark:bg-neutral-900 group-hover:bg-brand-primary/10 transition-all duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed font-light font-sans italic">
                "{item.desc}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
