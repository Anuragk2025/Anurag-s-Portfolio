const GITHUB_USERNAME = 'Anuragk2025'; // Personal GitHub profile

export const fetchGithubProjects = async () => {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
    if (!response.ok) throw new Error('Failed to fetch repos');
    const data = await response.json();
    return data.map(repo => ({
      id: repo.id,
      title: repo.name.replace(/-/g, ' ').replace(/_/g, ' '),
      description: repo.description || 'A premium project built with modern technologies.',
      techStack: [repo.language || 'Code'],
      githubLink: repo.html_url,
      liveLink: repo.homepage || repo.html_url,
      stars: repo.stargazers_count,
    }));
  } catch (error) {
    console.error('Error fetching GitHub projects:', error);
    return []; // Return empty array or mock data
  }
};

export const MOCK_PROJECTS = [
  {
    id: 4,
    title: "Gravity Space Portfolio",
    description: "A fully functional, modern, and interactive personal portfolio website with a Gravity-Based Space Theme, featuring smooth physics and immersive animations.",
    techStack: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
    githubLink: "https://github.com/Anuragk2025/space-portfolio",
    liveLink: "https://space-portfolio-git-main-anuragk2025s-projects.vercel.app/",
    image: "/space-portfolio-preview.png", // Fallback path if we get an image later
  },
  {
    id: 1,
    title: "EcoSphere Dashboard",
    description: "A high-performance real-time environmental monitoring dashboard with 3D visualizations.",
    techStack: ["React", "Three.js", "Tailwind CSS"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Lumina AI",
    description: "Next-generation artificial intelligence interface focused on minimalist UX and neural animations.",
    techStack: ["Next.js", "Framer Motion", "OpenAI"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Nova Wallet",
    description: "Secure, glassmorphism-inspired cryptocurrency wallet for the modern web.",
    techStack: ["React", "Ethers.js", "PostgreSQL"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
  }
];
