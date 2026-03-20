import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { fetchGithubProjects, MOCK_PROJECTS } from '../utils/github';

export const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      const githubProjects = await fetchGithubProjects();
      // Combine mock projects with GitHub projects
      setProjects([...MOCK_PROJECTS, ...githubProjects]);
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  return (
    <section id="projects" className="py-32 bg-neutral-50 dark:bg-neutral-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-brand-primary font-semibold tracking-widest uppercase text-sm mb-4 block">
              Case Studies
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl max-w-2xl">
              Featured work & <br /> 
              <span className="text-neutral-500">technical deep dives.</span>
            </h2>
          </div>
          <p className="text-lg text-text-secondary max-w-md font-sans leading-relaxed">
            A selection of projects where I've spent significant time 
            perfecting the UX, performance, and architecture.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[500px] bg-neutral-200 dark:bg-neutral-900 rounded-[32px]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
