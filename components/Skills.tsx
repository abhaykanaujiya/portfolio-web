'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Code2, Palette, Server, Wrench, Globe, Smartphone } from 'lucide-react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend')
  const [animationKey, setAnimationKey] = useState(0)

  // Force re-animation when category changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1)
  }, [activeCategory])

  const skillCategories = {
    frontend: {
      icon: Code2,
      title: 'Frontend Development',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'JavaScript (ES6+)', level: 95, description: 'Advanced knowledge of modern JavaScript' },
        { name: 'React.js', level: 95, description: 'Building complex UIs with hooks and context' },
        { name: 'Next.js', level: 90, description: 'Full-stack React applications with SSR/SSG' },
        { name: 'TypeScript', level: 88, description: 'Type-safe development and better code quality' },
        { name: 'Redux/Redux Toolkit', level: 92, description: 'State management for complex applications' },
        { name: 'HTML5 & CSS3', level: 95, description: 'Semantic markup and modern styling' },
      ]
    },
    styling: {
      icon: Palette,
      title: 'Styling & UI',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Tailwind CSS', level: 95, description: 'Utility-first CSS framework expertise' },
        { name: 'Material-UI', level: 88, description: 'Component library implementation' },
        { name: 'Styled Components', level: 85, description: 'CSS-in-JS styling solutions' },
        { name: 'Bootstrap', level: 80, description: 'Responsive design and components' },
        { name: 'Figma', level: 75, description: 'Design to code implementation' },
        { name: 'Responsive Design', level: 92, description: 'Mobile-first and cross-device compatibility' },
      ]
    },
    tools: {
      icon: Wrench,
      title: 'Tools & Workflow',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Git & GitHub', level: 90, description: 'Version control and collaboration' },
        { name: 'VS Code / Cursor AI', level: 95, description: 'Development environment expertise' },
        { name: 'Webpack', level: 82, description: 'Module bundling and optimization' },
        { name: 'Postman', level: 85, description: 'API testing and documentation' },
        { name: 'CI/CD Pipelines', level: 78, description: 'Automated deployment workflows' },
        { name: 'Performance Optimization', level: 88, description: 'Code splitting and lazy loading' },
      ]
    },
    technologies: {
      icon: Server,
      title: 'Technologies & APIs',
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'REST APIs', level: 90, description: 'RESTful service integration and design' },
        { name: 'OAuth & Authentication', level: 85, description: 'Secure user authentication flows' },
        { name: 'AWS S3', level: 75, description: 'Cloud storage and CDN integration' },
        { name: 'Jest Testing', level: 80, description: 'Unit and integration testing' },
        { name: 'Agile Methodology', level: 88, description: 'Sprint planning and collaboration' },
        { name: 'GraphQL', level: 70, description: 'Modern API query language' },
      ]
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  }

  const skillVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: (level: number) => ({
      width: `${level}%`,
      opacity: 1,
      transition: {
        width: { duration: 1.5, ease: 'easeOut', delay: 0.2 },
        opacity: { duration: 0.5 },
      },
    }),
  }

  return (
    <section id="skills" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Technical <span className="gradient-text">Skills</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              A comprehensive overview of my technical expertise and proficiency levels
            </motion.p>
          </div>

          {/* Category Tabs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {Object.entries(skillCategories).map(([key, category]) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === key
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.title}</span>
                  <span className="sm:hidden">{category.title.split(' ')[0]}</span>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Skills Display */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-background rounded-2xl border border-border shadow-lg p-6 md:p-8"
          >
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skillCategories[activeCategory as keyof typeof skillCategories].color} flex items-center justify-center shadow-lg`}>
                {(() => {
                  const Icon = skillCategories[activeCategory as keyof typeof skillCategories].icon
                  return <Icon className="h-6 w-6 text-white" />
                })()}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  {skillCategories[activeCategory as keyof typeof skillCategories].title}
                </h3>
                <p className="text-muted-foreground">
                  Specialized expertise and hands-on experience
                </p>
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
                <motion.div
                  key={`${activeCategory}-${skill.name}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="space-y-3"
                >
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-semibold text-foreground">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </div>
                    <span className="text-sm font-medium text-primary-600">{skill.level}%</span>
                  </div>
                  
                  <div className="relative">
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        key={`${activeCategory}-${skill.name}-bar-${animationKey}`}
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: `${skill.level}%`, opacity: 1 }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 1.2, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${skillCategories[activeCategory as keyof typeof skillCategories].color} rounded-full relative`}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Globe,
                title: 'Full-Stack Ready',
                description: 'Frontend expertise with backend understanding',
              },
              {
                icon: Smartphone,
                title: 'Mobile-First',
                description: 'Responsive design and PWA development',
              },
              {
                icon: Wrench,
                title: 'Modern Workflow',
                description: 'Latest tools and development practices',
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-muted/50 rounded-xl border border-border hover:border-primary-300 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
