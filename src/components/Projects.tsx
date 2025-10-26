import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gamepad2, Instagram, Globe, Video, Hand, ExternalLink } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      icon: Gamepad2,
      title: 'Game Control Through Hand Gesture',
      subtitle: 'Fruit Ninja',
      description: 'Interactive gaming experience using computer vision and hand tracking technology to control Fruit Ninja game with natural hand gestures.',
      tags: ['Python', 'Computer Vision', 'OpenCV', 'MediaPipe'],
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      icon: Instagram,
      title: 'Instagram Login Automation',
      description: 'Automated Instagram login system using Selenium WebDriver for testing and automation purposes with robust error handling.',
      tags: ['Python', 'Selenium', 'Web Automation', 'Testing'],
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: Globe,
      title: 'Lasak Enterprises Website',
      description: 'Modern, responsive corporate website built with React and Tailwind CSS featuring dynamic content and optimized performance.',
      tags: ['React.js', 'Tailwind CSS', 'Responsive Design', 'SEO'],
      gradient: 'from-violet-500 to-purple-500'
    },
    {
      icon: Video,
      title: 'Red Cloak Effect',
      subtitle: 'Computer Vision',
      description: 'Real-time video processing application that creates an invisible cloak effect using color detection and masking techniques.',
      tags: ['Python', 'OpenCV', 'Computer Vision', 'NumPy'],
      gradient: 'from-red-500 to-orange-500'
    },
    {
      icon: Hand,
      title: 'AlphaSign: Hand Gestures to Text',
      description: 'Machine learning model that converts hand gestures into text, enabling sign language recognition for accessibility.',
      tags: ['Python', 'TensorFlow', 'MediaPipe', 'ML'],
      gradient: 'from-blue-500 to-teal-500'
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>

      <motion.div
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              Projects Showcase
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 text-lg">
            Building innovative solutions with modern technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>

              <div className="relative h-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-slate-600 transition-all">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="mb-4"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                    <project.icon className="text-white" size={28} />
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold text-slate-100 mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-teal-400 group-hover:to-violet-400 group-hover:bg-clip-text transition-all">
                  {project.title}
                </h3>

                {project.subtitle && (
                  <p className="text-sm text-teal-400 mb-3">
                    {project.subtitle}
                  </p>
                )}

                <p className="text-slate-300 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-900/50 border border-slate-700 rounded-full text-xs text-slate-400 group-hover:border-slate-600 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-teal-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  View Project
                  <ExternalLink size={16} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
