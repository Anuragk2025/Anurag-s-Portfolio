import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-neutral-900 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-primary font-semibold tracking-widest uppercase text-sm mb-4 block">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Let's create something <br />
              <span className="text-neutral-500">extraordinary together.</span>
            </h2>
            <p className="text-lg text-neutral-400 max-w-md font-sans mb-12">
              Interested in a project or just want to say hello? 
              I'm always open to discussing new opportunities and 
              innovative ideas.
            </p>

            <div className="flex flex-col gap-6">
              <a href="mailto:anuragkaledhonkar11@gmail.com" className="flex items-center gap-4 text-xl hover:text-brand-primary transition-colors">
                <div className="p-3 bg-neutral-800 rounded-full"><Mail size={24} /></div>
                anuragkaledhonkar11@gmail.com
              </a>
              <div className="flex gap-4 pt-4">
                {[
                  { icon: <Github size={20} />, href: "https://github.com/Anuragk2025" },
                  { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/anurag-kaledhonkar-9148192a7/" },
                  { icon: <Twitter size={20} />, href: "#" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-neutral-800 hover:bg-brand-primary transition-all duration-300 rounded-full"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card bg-white/[0.03] p-10 rounded-[32px] border-white/5"
          >
            <form className="space-y-6 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-neutral-400">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-neutral-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-neutral-400">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-neutral-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-400">Message</label>
                <textarea 
                  rows="5"
                  className="w-full bg-neutral-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button className="btn-premium w-full bg-brand-primary hover:bg-brand-primary/90 flex items-center justify-center gap-2 text-lg">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
        
        <div className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500 font-sans">
          <p>© 2026 Personal Portfolio. All rights reserved.</p>
          <p>Designed with ❤️ using Apple-inspired aesthetics.</p>
        </div>
      </div>
    </section>
  );
};
