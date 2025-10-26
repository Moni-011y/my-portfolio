import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Check } from 'lucide-react';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contributions = [
    "Developed responsive web applications using React.js and Tailwind CSS",
    "Implemented SEO optimization strategies to improve website visibility",
    "Created dynamic, data-driven pages with seamless user experiences",
    "Enhanced UI/UX design for improved user engagement",
    "Collaborated with cross-functional teams for project delivery"
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900"></div>

      <motion.div
        className="absolute top-1/3 left-10 w-72 h-72 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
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
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

            <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-10">
              <div className="flex items-start gap-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
                  className="flex-shrink-0"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center">
                    <Briefcase className="text-slate-900" size={32} />
                  </div>
                </motion.div>

                <div className="flex-grow">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-2">
                      Web Developer Intern
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-teal-400 font-semibold text-lg">
                        Lasak Technologies Pvt. Ltd
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">
                        2025 – Present
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="mb-6"
                  >
                    <p className="text-slate-300 leading-relaxed">
                      Contributing to cutting-edge web development projects with a focus on modern technologies
                      and best practices. Actively involved in full-stack development and UI/UX enhancement.
                    </p>
                  </motion.div>

                  <div className="space-y-3">
                    {contributions.map((contribution, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                        className="flex items-start gap-3 group/item"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                          className="flex-shrink-0 mt-1"
                        >
                          <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500 flex items-center justify-center group-hover/item:bg-teal-500 transition-all">
                            <Check className="text-teal-400 group-hover/item:text-slate-900" size={14} />
                          </div>
                        </motion.div>
                        <p className="text-slate-300 group-hover/item:text-slate-100 transition-colors">
                          {contribution}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.3 }}
                    className="flex flex-wrap gap-2 mt-6"
                  >
                    {['React.js', 'Tailwind CSS', 'SEO', 'UI/UX', 'Web Development'].map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 1.4 + index * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-4 py-2 bg-slate-900/50 border border-teal-500/30 rounded-full text-sm text-teal-400 font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
