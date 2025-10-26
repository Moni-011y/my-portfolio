import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Moni-011y', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/monika-s-151289297/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:monikashanmugasundaram11@gmail.com', label: 'Email' }
  ];

  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 flex items-center justify-center text-slate-300 hover:text-teal-400 hover:border-teal-400 transition-all"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-2"
          >
            <p className="text-slate-400 flex items-center justify-center gap-2">
              Made with <Heart className="text-red-500" size={16} fill="currentColor" /> by Monika S
            </p>
            <p className="text-slate-500 text-sm">
              © 2025 All rights reserved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-slate-500 text-sm text-center"
          >
            Building the future, one line of code at a time
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
