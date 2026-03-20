import { motion, useScroll, useTransform } from 'framer-motion';


export const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40 pb-20">
      <motion.div 
        style={{ y: y1, opacity }}
        className="text-center z-10 px-6 mt-20"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            duration: 1.2, 
            ease: [0.2, 0, 0, 1],
            delay: 0.2
          }}
          className="mb-10 flex justify-center"
        >
          <div className="w-32 h-32 rounded-full border-4 border-brand-primary/10 overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] ring-1 ring-white/20">
            <img src="/profile.jpg" alt="Anurag" className="w-full h-full object-cover" />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0, 0, 1], delay: 0.4 }}
        >
          <span className="text-brand-primary font-medium tracking-[0.3em] uppercase text-[10px] mb-8 block opacity-90">
            Anurag Kaledhonkar | Full Stack Developer
          </span>
          <h1 className="mb-10 leading-[1.05] tracking-[-0.05em] font-semibold max-w-4xl mx-auto">
            Building 
            <span className="text-neutral-300 dark:text-neutral-700"> scalable </span>
            applications.<br />
            Designing
            <span className="text-neutral-300 dark:text-neutral-700"> modern </span>
            interfaces.
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-16 leading-relaxed font-sans font-light tracking-wide">
            Transforming complex requirements into seamless, recruiter-focused 
            digital solutions with a focus on clean architecture and high-end aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#projects" className="btn-premium bg-brand-primary text-white hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20 scale-105">
              View Projects
              <motion.span 
                animate={{ x: [0, 5, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-block ml-2"
              >
                →
              </motion.span>
            </a>
            <div className="flex items-center gap-4">
              <a href="/resume.pdf" target="_blank" className="btn-premium border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-sm">
                Download Resume
              </a>
              <a href="#contact" className="btn-premium bg-black dark:bg-white text-white dark:text-black text-sm">
                Contact Me
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-text-secondary">Scroll</span>
        <div className="w-px h-12 bg-neutral-200 dark:bg-neutral-800 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-4 bg-brand-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};
