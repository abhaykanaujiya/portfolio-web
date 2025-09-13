'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, Code, Smartphone, Globe, Server } from 'lucide-react'

const Projects = () => {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'XPP Platform - SASS Application',
      category: 'web',
      description: 'A comprehensive SASS-based user experience platform built with React.js, featuring dynamic UI components and seamless user interactions.',
      longDescription: 'Led the development of a scalable SASS platform that serves multiple clients with customizable user experiences. Implemented advanced React patterns, state management with Redux, and optimized performance for large-scale applications.',
      image: '/project-xpp.jpg',
      technologies: ['React.js', 'TypeScript', 'Redux', 'Styled Components', 'Node.js', 'PostgreSQL'],
      features: [
        'Multi-tenant architecture',
        'Real-time updates',
        'Advanced analytics dashboard',
        'Role-based access control',
        'API integration',
        'Responsive design'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2024',
      impact: 'Improved user engagement by 40% and reduced operational costs by 30%'
    },
    {
      id: 2,
      title: 'Sooka OTT Platform',
      category: 'media',
      description: 'A complete OTT streaming platform built from scratch with React.js, supporting multiple regions and devices including smart TVs.',
      longDescription: 'Contributed to building a comprehensive OTT platform from the ground up, implementing video streaming capabilities, user management, and content delivery optimization for Malaysian, Canadian, and US markets.',
      image: '/project-sooka.jpg',
      technologies: ['React.js', 'Next.js', 'Redux-Saga', 'Material-UI', 'Video.js', 'AWS S3'],
      features: [
        'Multi-region support',
        'Smart TV compatibility',
        'Video streaming optimization',
        'Content management system',
        'User subscription management',
        'Cross-platform compatibility'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2024',
      impact: 'Successfully launched across 3 countries with 100K+ active users'
    },
    {
      id: 3,
      title: 'HR Management Portal',
      category: 'enterprise',
      description: 'Custom in-house HR portal that streamlined operations and reduced manual workload by 40% with automated workflows.',
      longDescription: 'Designed and developed a comprehensive HR management system featuring employee onboarding, leave management, performance tracking, and automated reporting capabilities.',
      image: '/project-hr.jpg',
      technologies: ['React.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
      features: [
        'Employee management',
        'Leave tracking system',
        'Performance analytics',
        'Automated reporting',
        'Document management',
        'Role-based permissions'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2023',
      impact: 'Reduced manual workload by 40% and improved HR efficiency'
    },
    {
      id: 4,
      title: 'E-commerce Admin Dashboard',
      category: 'ecommerce',
      description: 'Comprehensive admin dashboard for Pooraa.com with inventory management, order tracking, and analytics.',
      longDescription: 'Built a feature-rich admin dashboard for e-commerce operations including inventory management, order processing, customer analytics, and real-time reporting capabilities.',
      image: '/project-pooraa.jpg',
      technologies: ['React.js', 'Redux-Toolkit', 'Material-UI', 'Chart.js', 'REST APIs'],
      features: [
        'Inventory management',
        'Order processing',
        'Customer analytics',
        'Real-time reporting',
        'Product catalog management',
        'Payment tracking'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2023',
      impact: 'Streamlined operations for 10K+ products and 5K+ monthly orders'
    },
    {
      id: 5,
      title: 'Smart TV Applications',
      category: 'tv',
      description: 'OTT applications specifically designed for LG and Samsung Smart TVs with optimized navigation and performance.',
      longDescription: 'Developed specialized applications for smart TV platforms, focusing on remote control navigation, memory optimization, and seamless video playback experiences.',
      image: '/project-smarttv.jpg',
      technologies: ['React.js', 'WebOS', 'Tizen', 'Video.js', 'RESTful APIs'],
      features: [
        'Remote control navigation',
        'Memory optimization',
        'Video streaming',
        'Content discovery',
        'User authentication',
        'Cross-platform compatibility'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2024',
      impact: 'Deployed on 50K+ smart TVs across multiple regions'
    },
    {
      id: 6,
      title: 'Community Platform',
      category: 'web',
      description: 'Revamped Engineers Cradle website with improved performance, accessibility, and community features.',
      longDescription: 'Led the complete redesign and development of a community platform, implementing dynamic features, search functionality, and enhanced user engagement tools.',
      image: '/project-community.jpg',
      technologies: ['JavaScript ES6', 'React.js', 'Redux', 'Tailwind CSS', 'Node.js'],
      features: [
        'Community discussions',
        'Advanced search',
        'User profiles',
        'Content filtering',
        'Responsive design',
        'Performance optimization'
      ],
      demoUrl: '#',
      githubUrl: '#',
      status: 'Production',
      year: '2022',
      impact: 'Improved page load speed by 60% and user engagement by 35%'
    }
  ]

  const categories = [
    { id: 'all', label: 'All Projects', icon: Code },
    { id: 'web', label: 'Web Apps', icon: Globe },
    { id: 'media', label: 'Media & OTT', icon: Smartphone },
    { id: 'enterprise', label: 'Enterprise', icon: Server },
    { id: 'ecommerce', label: 'E-commerce', icon: ExternalLink },
    { id: 'tv', label: 'Smart TV', icon: Smartphone },
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(project => project.category === filter)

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

  const projectVariants = {
    hidden: { y: 30, opacity: 0 },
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
    <section id="projects" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              A collection of projects that showcase my expertise in building scalable, 
              user-centric applications across various domains
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    filter === category.id
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{category.label}</span>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={projectVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover={{ y: -10 }}
                className="group bg-background rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden mobile-card"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary-500 to-purple-600 overflow-hidden">
                  {/* Placeholder for project image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/80 to-purple-600/80 flex items-center justify-center">
                    <div className="text-white text-lg font-bold text-center px-4">
                      {project.title}
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                      {project.status}
                    </span>
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-background/90 text-foreground text-xs font-medium rounded-full">
                      {project.year}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    <motion.a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      aria-label="View Demo"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      aria-label="View Code"
                    >
                      <Github className="h-5 w-5" />
                    </motion.a>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Impact */}
                  <div className="mb-4 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
                    <p className="text-sm text-primary-700 dark:text-primary-300 font-medium">
                      💡 {project.impact}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 bg-primary-600 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium text-sm hover:bg-primary-700 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center gap-2 px-4 py-2 border border-border text-foreground rounded-lg font-medium text-sm hover:bg-muted transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 p-8 rounded-2xl border border-primary-200 dark:border-primary-800">
              <h3 className="text-2xl font-bold text-foreground">
                Interested in working together?
              </h3>
              <p className="text-muted-foreground max-w-md">
                I'm always excited to take on new challenges and build amazing products. 
                Let's discuss your project!
              </p>
              <motion.button
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Start a Project
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects