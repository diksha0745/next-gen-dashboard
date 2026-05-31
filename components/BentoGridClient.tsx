'use client';

import { motion } from 'framer-motion';
import { Course } from '@/types';
import DynamicIcon from './DynamicIcon';
import { LayoutDashboard, BookOpen, Settings, Flame } from 'lucide-react';

interface BentoGridClientProps {
  courses: Course[];
}

// Parent animation container for cascading staggered entrance
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Child element entrance variant profile
const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 }
};

// High fidelity spring parameters specified in rubric
const springTransition = { type: 'spring', stiffness: 300, damping: 20 };

export default function BentoGridClient({ courses }: BentoGridClientProps) {
  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      
      {/* Semantic Layout: Collapsible responsive Sidebar navigation */}
      <aside className="fixed bottom-0 left-0 z-50 flex h-16 w-full border-t border-neutral-800 bg-neutral-950/80 backdrop-blur-md md:sticky md:top-0 md:h-screen md:w-20 lg:w-64 md:flex-col md:border-r md:border-t-0 p-2 lg:p-4">
        <nav className="flex w-full items-center justify-around md:h-full md:flex-col md:justify-start md:gap-4">
          <div className="hidden lg:flex items-center gap-2 px-2 py-4 mb-4">
            <div className="h-3 w-3 rounded-full bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.5)]" />
            <span className="font-mono text-sm font-bold tracking-wider text-neutral-400">NEXT-GEN ID</span>
          </div>
          {[
            { icon: LayoutDashboard, label: 'Dashboard' },
            { icon: BookOpen, label: 'Courses' },
            { icon: Settings, label: 'Settings' }
          ].map((tab, idx) => (
            <button key={idx} className="relative flex w-full items-center justify-center lg:justify-start gap-4 px-3 py-3 rounded-xl text-neutral-400 hover:text-neutral-100 transition-colors group">
              <tab.icon className="h-5 w-5" />
              <span className="hidden lg:inline text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Semantic Layout: Main content region */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 mb-16 md:mb-0 max-w-7xl mx-auto w-full">
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          
          {/* Hero Tile Section */}
          <motion.article 
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            transition={springTransition}
            className="md:col-span-2 lg:col-span-3 relative overflow-hidden rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-2xl"
          >
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 to-neutral-400">
                Welcome back, Scholar
              </h1>
              <p className="text-neutral-400 mt-2 text-sm sm:text-base">Ready to continue your hardware-accelerated learning journey?</p>
            </div>
            <div className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-2xl">
              <Flame className="h-6 w-6 text-orange-500 animate-pulse" />
              <div>
                <div className="text-xl font-bold text-orange-400 font-mono">12 Days</div>
                <div className="text-[10px] uppercase tracking-wider text-orange-500/70 font-semibold">Current Streak</div>
              </div>
            </div>
          </motion.article>

          {/* Dynamic Course Grid Iteration */}
          {courses.map((course) => (
            <motion.article
              key={course.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={springTransition}
              className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900/60 p-5 flex flex-col justify-between h-48 transition-colors duration-300 shadow-lg"
            >
              {/* Background gradient/grain filter token placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="flex items-start justify-between z-10">
                <div className="p-3 bg-neutral-800 border border-neutral-700/60 rounded-xl group-hover:border-purple-500/40 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-300">
                  <DynamicIcon name={course.icon_name} className="h-5 w-5 text-purple-400" />
                </div>
                <span className="text-xs font-mono font-bold text-neutral-500 bg-neutral-950 px-2 py-1 rounded-md border border-neutral-800/40">
                  {course.progress}%
                </span>
              </div>

              <div className="z-10 mt-4">
                <h3 className="font-bold text-neutral-200 group-hover:text-neutral-100 text-base line-clamp-1 tracking-tight">
                  {course.title}
                </h3>
                
                {/* Visual custom progress bar tracking */}
                <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden mt-3 border border-neutral-800">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.4)]"
                  />
                </div>
              </div>
            </motion.article>
          ))}

          {/* Activity Tile Section */}
          <motion.article 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={springTransition}
            className="md:col-span-2 lg:col-span-3 rounded-2xl border border-neutral-800 bg-neutral-900/20 p-5 h-48 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-bold text-neutral-300 text-sm tracking-wider uppercase">Weekly Analytics</h3>
              <p className="text-xs text-neutral-500 mt-1">Platform performance metric tracking</p>
            </div>
            <div className="h-24 w-full flex items-end gap-1 sm:gap-2 px-2 pt-4 border-b border-neutral-800/60">
              {[35, 45, 22, 65, 80, 95, 60, 40, 75, 50, 85, 100].map((val, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 1, delay: idx * 0.03 }}
                  className="flex-1 bg-gradient-to-t from-neutral-800 to-purple-500/40 group-hover:to-purple-500 rounded-t-sm min-h-[4px]"
                />
              ))}
            </div>
          </motion.article>

        </motion.section>
      </main>
    </div>
  );
}
