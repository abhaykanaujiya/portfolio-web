'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Users, Award, Clock } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: '3+ Years Experience',
      description: 'Building scalable web applications with modern technologies',
    },
    {
      icon: Palette,
      title: 'UI/UX Focus',
      description: 'Creating intuitive and beautiful user experiences',
    },
    {
      icon: Rocket,
      title: 'Performance Optimization',
      description: 'Enhancing application speed and user satisfaction',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Working effectively with cross-functional teams',
    },
    {
      icon: Award,
      title: 'Quality Code',
      description: 'Writing clean, maintainable, and testable code',
    },
    {
      icon: Clock,
      title: 'Agile Development',
      description: 'Experienced in agile methodologies and CI/CD practices',
    },
  ]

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

  return (
    <section id="about" className="py-20 lg:py-32 bg-muted/30">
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
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Passionate about creating exceptional digital experiences that make a difference
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Story */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm a passionate <span className="text-primary-600 font-semibold">Frontend Developer</span> with 
                  over 3 years of experience crafting digital experiences that users love. My journey in web 
                  development started with curiosity and has evolved into a deep passion for creating scalable, 
                  performant applications.
                </p>
                
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Throughout my career, I've had the privilege of working with amazing teams at companies like 
                  <span className="text-primary-600 font-semibold"> Horizon BroadBand</span>, 
                  <span className="text-primary-600 font-semibold"> Busy Infotech (IndiaMART)</span>, and 
                  <span className="text-primary-600 font-semibold"> Engineers Cradle</span>, 
                  where I've led projects from conception to deployment.
                </p>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  My expertise lies in <span className="text-primary-600 font-semibold">React.js, Next.js, and TypeScript</span>, 
                  but I'm always excited to learn new technologies. I believe in writing clean, maintainable code 
                  and creating user experiences that are not just functional, but delightful.
                </p>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  When I'm not coding, you'll find me exploring the latest web technologies, contributing to 
                  open source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center p-4 bg-background rounded-lg border border-border shadow-sm">
                  <div className="text-2xl font-bold text-primary-600">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg border border-border shadow-sm">
                  <div className="text-2xl font-bold text-primary-600">3+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Highlights Grid */}
            <motion.div variants={itemVariants} className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-start gap-4 p-6 bg-background rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300 mobile-card"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                      <highlight.icon className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 p-6 rounded-2xl border border-primary-200 dark:border-primary-800">
              <div className="text-left">
                <p className="text-lg font-semibold text-foreground">
                  Ready to build something amazing together?
                </p>
                <p className="text-muted-foreground">
                  Let's discuss your next project and bring your ideas to life.
                </p>
              </div>
              <motion.button
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap"
              >
                Let's Talk
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About