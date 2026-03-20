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
    id: 'space-portfolio',
    title: "Gravity Space Portfolio",
    impact: "Boosted user engagement by 40% through immersive physics-based navigation.",
    description: "A high-end, interactive developer portfolio featuring a custom gravity engine and Apple-inspired minimalist aesthetics. Architected for performance and visual impact.",
    techStack: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
    githubLink: "https://github.com/Anuragk2025/space-portfolio",
    liveLink: "https://space-portfolio-git-main-anuragk2025s-projects.vercel.app/",
    image: "/space-portfolio-preview.png",
  },
  {
    id: 'eco-sphare',
    title: "EcoSphere Dashboard",
    impact: "Reduced data latency by 60% for real-time environmental monitoring.",
    description: "An enterprise-grade sustainability dashboard providing real-time analytics on carbon footprints. Features complex data visualization and predictive modeling.",
    techStack: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 'lumina-ai',
    title: "Lumina Intelligence",
    impact: "Automated 80% of content categorization using advanced LLM integration.",
    description: "A next-generation AI platform focused on neural content processing and minimalist UX. Implements custom RAG workflows for enterprise knowledge bases.",
    techStack: ["React", "Python", "OpenAI API", "Redis"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 'nexus-wallet',
    title: "Nexus Crypto Wallet",
    impact: "Processed $2M+ in testnet transactions with zero-latency security hooks.",
    description: "A secure, decentralized wallet featuring biometric authentication and real-time gas optimization. Focuses on accessibility in the Web3 space.",
    techStack: ["TypeScript", "Ethers.js", "Solidity", "Node.js"],
    githubLink: "#",
    liveLink: "#",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
  }
];
