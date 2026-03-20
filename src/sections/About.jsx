import { motion } from 'framer-motion';
import { Target, Zap, Shield, Award } from 'lucide-react';

export const About = () => {
  const strengths = [
    { icon: <Target className="text-brand-primary" />, title: "Strategy-First", desc: "Aligning technical solutions with business goals." },
    { icon: <Zap className="text-brand-primary" />, title: "Fast Performance", desc: "Optimizing for speed and efficiency at every level." },
    { icon: <Shield className="text-brand-primary" />, title: "Quality Code", desc: "Writing clean, maintainable, and scalable codebases." },
    { icon: <Award className="text-brand-primary" />, title: "Award Winning", desc: "Recognized for excellence in design and development." },
  ];

  return (
    <section id="about" className="py-32 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-primary font-semibold tracking-widest uppercase text-sm mb-4 block">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Passionate about creating <br /> 
              <span className="text-neutral-500">meaningful digital products.</span>
            </h2>
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed font-sans">
              <p>
                I am a passionate developer dedicated to building immersive digital 
                experiences that push the boundaries of the web. My work focuses on 
                the intersection of clean architecture and captivating visual design.
              </p>
              <p>
                With a strong foundation in modern frameworks like React and Next.js, 
                I specialize in creating interactive products—like my signature 
                Gravity Space Portfolio—that combine complex physics with 
                Apple-inspired minimalist aesthetics.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] dark:shadow-none ring-1 ring-black/5 dark:ring-white/10">
              <img 
                src="/profile.jpg" 
                alt="Anurag Kaledhonkar" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0, 0, 1], delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {strengths.map((item, index) => (
              <div key={index} className="p-8 rounded-[32px] border border-neutral-100 dark:border-neutral-800/50 hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-all duration-500 group">
                <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-2xl bg-neutral-50 dark:bg-neutral-900 group-hover:bg-brand-primary/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
