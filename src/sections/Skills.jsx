import { motion } from 'framer-motion';
import { Code, Server, Palette } from 'lucide-react';

const SkillCategory = ({ title, icon, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="p-10 rounded-[40px] border border-neutral-100 dark:border-neutral-800/50 hover:bg-neutral-50 dark:hover:bg-neutral-900/50 hover:border-brand-primary/20 transition-all duration-700 group"
  >
    <div className="flex items-center gap-6 mb-10">
      <div className="w-14 h-14 flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 rounded-2xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-brand-primary/20">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2.5 font-sans">
      {skills.map((skill) => (
        <span 
          key={skill} 
          className="px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-full text-xs font-medium text-text-secondary hover:border-brand-primary hover:text-brand-primary transition-all duration-300 cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

export const Skills = () => {
  const categories = [
    {
      title: "Frontend",
      icon: <Code size={24} />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
      delay: 0.1
    },
    {
      title: "Backend",
      icon: <Server size={24} />,
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL", "Prisma"],
      delay: 0.2
    },
    {
      title: "Tools & DevOps",
      icon: <Palette size={24} />,
      skills: ["Git", "Docker", "AWS", "Vercel", "CI/CD", "Jest"],
      delay: 0.3
    }
  ];

  return (
    <section id="skills" className="py-32">
      <div className="container mx-auto px-6">
        <div className="mb-24">
          <span className="text-brand-primary font-medium tracking-[0.2em] uppercase text-xs mb-4 block">
            The Arsenal
          </span>
          <h2 className="mb-8 leading-tight">Tools of the Trade</h2>
          <p className="max-w-2xl text-text-secondary leading-relaxed font-light font-sans text-lg">
            A curated selection of technologies I use to build premium 
            digital products that stand out from the noise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <SkillCategory key={cat.title} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
};
