import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { useEffect } from 'react';
import { MOCK_PROJECTS } from '../utils/github';

export const CaseStudy = () => {
  const { id } = useParams();
  
  // Find project by slug/id directly from MOCK_PROJECTS
  const project = MOCK_PROJECTS.find(p => p.id === id) || MOCK_PROJECTS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-text-secondary hover:text-brand-primary transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Projects
        </Link>

        <header className="mb-20">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map(tech => (
              <span key={tech} className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold uppercase tracking-widest">
                {tech}
              </span>
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl mb-8 leading-tight">{project.title}</h1>
          <p className="text-2xl text-text-secondary font-sans leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </header>

        <div className="aspect-video rounded-[40px] overflow-hidden mb-20 shadow-2xl">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          <div className="lg:col-span-2 space-y-16 font-sans">
            <section>
              <h2 className="text-3xl mb-6 font-serif">The Challenge</h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                The objective was to build a highly scalable and performant solution that addresses 
                user needs while maintaining a premium aesthetic. We faced challenges with 
                real-time data synchronization and complex state management across different modules.
              </p>
            </section>

            <section>
              <h2 className="text-3xl mb-6 font-serif">Our Approach</h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                We adopted a modular architecture, leveraging React's functional components and 
                serverless functions for back-end logic. For the UI, we used Tailwind CSS 
                to ensure a custom, consistent design system that reflects the brand's identity.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-[32px]">
                  <h3 className="text-xl mb-4 font-serif">Architecture</h3>
                  <p className="text-sm text-text-secondary">Modular, atomic design system with centralized state management.</p>
                </div>
                <div className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-[32px]">
                  <h3 className="text-xl mb-4 font-serif">Performance</h3>
                  <p className="text-sm text-text-secondary">Image lazy loading, bundle splitting, and edge caching.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl mb-6 font-serif">Final Result</h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                The final product resulted in a 25% increase in user engagement and 
                significantly improved lighthouse scores across the board. The seamless 
                integration with third-party APIs allowed for a rich, data-driven experience.
              </p>
            </section>
          </div>

          <aside className="space-y-12">
            <div>
              <h3 className="text-sm uppercase tracking-widest font-bold text-text-secondary mb-4">Links</h3>
              <div className="flex flex-col gap-4 font-sans">
                <a href={project.liveLink} className="flex items-center justify-between p-4 glass-card rounded-2xl group">
                  Live Preview <ExternalLink size={18} className="group-hover:text-brand-primary" />
                </a>
                <a href={project.githubLink} className="flex items-center justify-between p-4 glass-card rounded-2xl group">
                  Source Code <Github size={18} className="group-hover:text-brand-primary" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest font-bold text-text-secondary mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
                <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm">Git</span>
                <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm">Vercel</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
};
