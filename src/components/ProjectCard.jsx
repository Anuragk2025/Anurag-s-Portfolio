import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProjectCard = ({ project }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
      className="relative group h-full"
    >
      <div className="bg-white dark:bg-black rounded-[40px] overflow-hidden border border-neutral-100 dark:border-neutral-800/50 hover:border-brand-primary/20 transition-all duration-700 h-full flex flex-col group hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-none bg-grid-small-black/[0.02] dark:bg-grid-small-white/[0.02]">
        {project.image && (
          <div className="relative h-72 overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm flex items-center justify-center gap-4">
               <Link 
                to={`/project/${project.id}`}
                className="btn-premium bg-white text-black text-sm px-6 py-2"
               >
                 View Case Study
               </Link>
            </div>
          </div>
        )}

        <div className="p-10 flex flex-col flex-grow">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map(tech => (
              <span key={tech} className="text-[10px] uppercase tracking-[0.2em] font-medium px-3 py-1 bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 text-text-secondary rounded-full">
                {tech}
              </span>
            ))}
          </div>
          
          <h3 className="text-2xl font-semibold mb-2 leading-tight group-hover:text-brand-primary transition-colors duration-500">{project.title}</h3>
          
          {project.impact && (
            <div className="mb-6 p-3 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
              <p className="text-[10px] uppercase tracking-wider font-bold text-brand-primary mb-1">Impact</p>
              <p className="text-sm font-medium italic text-text-primary leading-snug">
                "{project.impact}"
              </p>
            </div>
          )}

          <p className="text-text-secondary text-base font-sans mb-8 flex-grow leading-relaxed font-light">
            {project.description}
          </p>

          <div className="flex items-center justify-between pt-8 border-t border-neutral-50 dark:border-neutral-900/50">
            <div className="flex gap-4">
              <a href={project.githubLink} target="_blank" rel="noreferrer" className="p-3 bg-neutral-50 dark:bg-neutral-900 hover:bg-brand-primary/10 hover:text-brand-primary rounded-full transition-all duration-300">
                <Github size={20} />
              </a>
              <a href={project.liveLink} target="_blank" rel="noreferrer" className="p-3 bg-neutral-50 dark:bg-neutral-900 hover:bg-brand-primary/10 hover:text-brand-primary rounded-full transition-all duration-300">
                <ExternalLink size={20} />
              </a>
            </div>
            <Link 
              to={`/project/${project.id}`}
              className="text-sm font-medium flex items-center gap-2 group/link"
            >
              Case Study
              <motion.span 
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
