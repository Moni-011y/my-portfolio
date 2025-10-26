import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      degree: 'B.Tech in AI & Data Science',
      institution: 'Jansons Institute of Technology',
      period: '2023 – Present',
      score: 'CGPA: 8.87',
      gradient: 'from-teal-500 to-cyan-500',
      highlights: [
        'Specializing in Artificial Intelligence and Data Science',
        'Strong foundation in machine learning and deep learning',
        'Hands-on experience with real-world AI projects'
      ]
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'A.R.C Matriculation Higher Secondary School',
      period: '2022 – 2023',
      score: 'Score: 87%',
      gradient: 'from-violet-500 to-purple-500',
      highlights: [
        'Excelled in Mathematics and Computer Science',
        'Developed strong analytical and problem-solving skills',
        'Participated in coding competitions and tech events'
      ]
    }
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>

      <motion.div
        className="absolute top-1/3 right-20 w-80 h-80 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 9,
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
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Education Timeline
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 text-lg">
            Academic journey and achievements
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-violet-500 to-purple-500 hidden md:block"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="md:ml-20">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="group relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${edu.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>

                    <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-slate-600 transition-all">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3, type: "spring" }}
                        className="absolute -left-4 md:-left-[4.5rem] top-8 w-16 h-16 rounded-full bg-gradient-to-r from-slate-800 to-slate-700 border-4 border-slate-900 flex items-center justify-center"
                      >
                        <div className={`w-full h-full rounded-full bg-gradient-to-r ${edu.gradient} flex items-center justify-center`}>
                          <GraduationCap className="text-white" size={28} />
                        </div>
                      </motion.div>

                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-100 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-teal-400 group-hover:to-violet-400 group-hover:bg-clip-text transition-all">
                            {edu.degree}
                          </h3>
                          <p className="text-teal-400 font-semibold text-lg mb-2">
                            {edu.institution}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 mt-2 md:mt-0 md:items-end">
                          <div className="flex items-center gap-2 text-slate-400">
                            <Calendar size={16} />
                            <span>{edu.period}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award size={16} className="text-violet-400" />
                            <span className={`font-bold bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent`}>
                              {edu.score}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mt-4">
                        {edu.highlights.map((highlight, hIndex) => (
                          <motion.div
                            key={hIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.4, delay: index * 0.2 + 0.5 + hIndex * 0.1 }}
                            className="flex items-start gap-3 group/item"
                          >
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${edu.gradient} mt-2 flex-shrink-0`}></div>
                            <p className="text-slate-300 group-hover/item:text-slate-100 transition-colors">
                              {highlight}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
