import { motion } from 'framer-motion';

const ExperienceItem = ({ year, role, company, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="flex gap-12 mb-16 relative"
  >
    <div className="hidden md:block w-32 pt-1 text-right">
      <span className="text-sm font-medium text-neutral-400 dark:text-neutral-500 tracking-wider font-sans uppercase">{year.split(' — ')[0]}</span>
    </div>
    
    <div className="relative pl-12 border-l border-neutral-100 dark:border-neutral-800/50">
      <div className="absolute top-2 -left-1.5 w-3 h-3 rounded-full bg-brand-primary/20 border-2 border-brand-primary z-10 box-content" />
      <div className="md:hidden mb-2">
        <span className="text-xs font-bold text-brand-primary tracking-widest uppercase">{year}</span>
      </div>
      <h3 className="text-2xl font-semibold mb-2">{role}</h3>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-brand-primary font-medium">{company}</span>
        <span className="w-1 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        <span className="text-sm text-text-secondary">{year}</span>
      </div>
      <p className="text-text-secondary max-w-xl font-sans leading-relaxed font-light">
        {desc}
      </p>
    </div>
  </motion.div>
);

export const Experience = () => {
  const experiences = [
    {
      year: "2023 — Present",
      role: "Full Stack Developer",
      company: "Freelance / Projects",
      desc: "Architecting and delivering high-end digital products for diverse clients. Specialized in React ecosystems, scalable Node.js backends, and Apple-inspired UI systems."
    },
    {
      year: "2022 — 2023",
      role: "Software Engineering Intern",
      company: "Tech Solutions Inc.",
      desc: "Contributed to core product features using MERN stack. Optimized database queries and improved frontend component reusability, leading to a 20% faster development cycle."
    },
    {
      year: "2021 — 2022",
      role: "Frontend Developer",
      company: "WebCraft Studio",
      desc: "Developed pixel-perfect, responsive interfaces for e-commerce platforms. Implemented advanced animations and ensured cross-browser compatibility across all devices."
    }
  ];

  return (
    <section id="experience" className="py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-24">
          <span className="text-brand-primary font-medium tracking-[0.2em] uppercase text-xs mb-4 block">
            The Journey
          </span>
          <h2 className="mb-8 leading-tight">Professional Timeline</h2>
        </div>

        <div className="relative">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
