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
          <span className="text-brand-primary font-medium tracking-[0.2em] uppercase text-xs mb-6 block opacity-80">
            Anurag Kaledhonkar | Creative Developer
          </span>
          <h1 className="mb-8 leading-[1.05] tracking-[-0.04em] font-semibold">
            Building.<br />
            Scaling.<br />
            <span className="text-neutral-300 dark:text-neutral-700">Perfecting.</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed font-sans font-light tracking-wide">
            Crafting high-end digital experiences with a focus on minimalism, 
            performance, and professional impact. Inspired by Apple's design philosophy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="btn-premium bg-brand-primary text-white hover:bg-brand-primary/90 shadow-xl shadow-brand-primary/20">
              View Projects
            </a>
            <a href="#contact" className="btn-premium glass-card hover:bg-neutral-50 dark:hover:bg-neutral-900">
              Get in touch
            </a>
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
