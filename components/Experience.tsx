'use client'

import { motion } from 'framer-motion'
import { Building2, Calendar, MapPin, ExternalLink, Briefcase } from 'lucide-react'
import { useState } from 'react'

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(0)

  const experiences = [
    {
      id: 0,
      company: 'Horizon BroadBand Private Limited',
      position: 'Frontend Developer',
      location: 'Remote',
      duration: 'Aug 2023 - June 2025',
      type: 'Full-time',
      logo: '/horizon-logo.png', // You'll need to add company logos
      website: 'https://horizonbroadband.com',
      description: 'Led development of SASS-based applications and OTT platforms, contributing to multiple client projects and internal tools.',
      achievements: [
        'Led the development of a SASS-based user experience app (XPP Platform) using React JS',
        'Developed OTT Web App for Malaysian, Canadian, and US clients with reusable UI components',
        'Contributed to the Sooka OTT platform development from scratch',
        'Built internal projects including Mini EPG and Subscription Packs',
        'Designed dynamic Rails UI/UX solutions optimized for mobile, web, and smart TVs',
        'Developed OTT web apps and TV Apps for LG and Samsung platforms',
        'Built custom in-house HR portal, reducing manual workload by 40%',
        'Integrated Facebook, Google, and Apple login APIs for seamless authentication',
        'Enhanced performance through optimized code and lazy loading techniques',
      ],
      technologies: ['React.js', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'Webpack', 'OAuth APIs'],
      projects: ['XPP Platform', 'Sooka OTT', 'HR Portal', 'Mini EPG', 'Smart TV Apps']
    },
    {
      id: 1,
      company: 'Busy Infotech PVT LTD (IndiaMART)',
      position: 'Frontend Developer',
      location: 'Noida, India',
      duration: 'June 2022 - June 2023',
      type: 'Full-time',
      logo: '/busy-logo.png',
      website: 'https://busy.in',
      description: 'Worked on Busy\'s website and various internal tools, focusing on e-commerce solutions and inventory management systems.',
      achievements: [
        'Worked on Busy\'s main website under the Busy UI team',
        'Developed comprehensive Admin Dashboard for Pooraa.com',
        'Contributed to Cart Checkout modal with enhanced user experience',
        'Implemented Inventory E-invoicing system for customers',
        'Designed multiple modules for HiBusy including AC Stock Summary Report',
        'Built customer-facing features and internal management panels',
        'Developed SKU and Subscription Management systems',
        'Worked on Customer Relationships and Order management system',
      ],
      technologies: ['React.js', 'Next.js', 'Redux', 'Redux-thunk', 'Redux-saga', 'Material-UI', 'Tailwind CSS'],
      projects: ['Busy Website', 'Pooraa.com Dashboard', 'HiBusy Modules', 'E-invoicing System']
    },
    {
      id: 2,
      company: 'Engineers Cradle',
      position: 'Frontend Developer',
      location: 'Remote',
      duration: 'Jan 2022 - June 2022',
      type: 'Full-time',
      logo: '/engineers-logo.png',
      website: 'https://engineerscradle.com',
      description: 'Revamped the official website and implemented new features to improve user engagement and performance.',
      achievements: [
        'Revamped the official website to improve performance and accessibility',
        'Implemented Redux for scalable state management across the application',
        'Developed key community features including dynamic navigation and filtering',
        'Built unified search experience to enhance user navigation',
        'Collaborated with UI/UX team to redesign components for better responsiveness',
        'Ensured cross-browser compatibility and optimized performance for low-end devices',
      ],
      technologies: ['JavaScript (ES6)', 'React.js', 'Redux', 'Redux-thunk', 'Redux-saga', 'Material-UI', 'Tailwind CSS'],
      projects: ['Company Website Revamp', 'Community Features', 'Search System']
    }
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
    <section id="experience" className="py-20 lg:py-32 bg-muted/30">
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
              Work <span className="gradient-text">Experience</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              My professional journey building scalable applications and leading development projects
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Timeline Sidebar */}
            <motion.div variants={itemVariants} className="lg:col-span-4">
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <motion.button
                    key={exp.id}
                    onClick={() => setActiveExperience(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${
                      activeExperience === index
                        ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-300 dark:border-primary-700 shadow-lg'
                        : 'bg-background border-border hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        activeExperience === index
                          ? 'bg-primary-600 text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <Building2 className="h-6 w-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className={`font-semibold truncate ${
                          activeExperience === index ? 'text-primary-700 dark:text-primary-300' : 'text-foreground'
                        }`}>
                          {exp.company}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate">{exp.position}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Experience Details */}
            <motion.div variants={itemVariants} className="lg:col-span-8">
              <motion.div
                key={activeExperience}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-background rounded-2xl border border-border shadow-lg p-6 md:p-8 mobile-card"
              >
                {/* Company Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {experiences[activeExperience].company.split(' ').map(word => word[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {experiences[activeExperience].company}
                      </h3>
                      <p className="text-lg text-primary-600 font-medium">
                        {experiences[activeExperience].position}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {experiences[activeExperience].duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {experiences[activeExperience].location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {experiences[activeExperience].type}
                        </div>
                      </div>
                    </div>
                  </div>
                  <motion.a
                    href={experiences[activeExperience].website}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Visit Website
                  </motion.a>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {experiences[activeExperience].description}
                </p>

                {/* Key Achievements */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {experiences[activeExperience].achievements.map((achievement, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="leading-relaxed">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {experiences[activeExperience].technologies.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-3 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full border border-primary-200 dark:border-primary-800"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Key Projects */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Key Projects
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {experiences[activeExperience].projects.map((project, index) => (
                      <motion.div
                        key={project}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-muted/50 rounded-lg border border-border"
                      >
                        <span className="text-sm font-medium text-foreground">{project}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Experience Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 p-8 rounded-2xl border border-primary-200 dark:border-primary-800"
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to contribute to your team's success
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              With diverse experience across multiple companies and projects, I bring a proven track record 
              of delivering high-quality solutions and driving technical excellence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">3+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">50+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-muted-foreground">Technologies Mastered</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience