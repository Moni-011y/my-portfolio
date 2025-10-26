import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Wrench, MessageSquare } from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      icon: Code2,
      title: 'Web Development',
      gradient: 'from-teal-500 to-cyan-500',
      skills: ['React.js', 'Tailwind CSS', 'HTML', 'CSS', 'WordPress']
    },
    {
      icon: Palette,
      title: 'Programming',
      gradient: 'from-violet-500 to-purple-500',
      skills: ['Python', 'Java', 'Data Structures', 'Algorithms', 'OOP']
    },
    {
      icon: Wrench,
      title: 'Tools & Technologies',
      gradient: 'from-blue-500 to-teal-500',
      skills: ['Blender 3D', 'Git', 'VS Code', 'OpenCV', 'TensorFlow']
    },
    {
      icon: MessageSquare,
      title: 'Soft Skills',
      gradient: 'from-pink-500 to-rose-500',
      skills: ['Communication', 'Time Management', 'Problem Solving', 'Teamwork', 'Adaptability']
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900"></div>

      <motion.div
        className="absolute top-1/4 left-20 w-80 h-80 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-3xl"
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
            <span className="bg-gradient-to-r from-teal-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 via-violet-500 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 text-lg">
            Constantly learning and evolving with technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>

              <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-slate-600 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${category.gradient} flex items-center justify-center`}>
                      <category.icon className="text-white" size={28} />
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05
                      }}
                      whileHover={{
                        scale: 1.1,
                        y: -4,
                        boxShadow: "0 10px 30px rgba(20, 184, 166, 0.3)"
                      }}
                      className="relative group/skill"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-lg blur opacity-0 group-hover/skill:opacity-50 transition-opacity`}></div>
                      <div className="relative px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-300 font-medium group-hover/skill:border-slate-600 group-hover/skill:text-slate-100 transition-all">
                        {skill}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="max-w-3xl mx-auto bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">
              Always Learning
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks,
              tools, and methodologies to stay at the forefront of software development and AI innovation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
