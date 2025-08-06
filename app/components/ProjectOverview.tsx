'use client'

import { motion } from 'framer-motion'
import { 
  Target, 
  Zap, 
  Shield, 
  Users, 
  Clock, 
  DollarSign,
  Database,
  Globe,
  Code,
  Server
} from 'lucide-react'

export default function ProjectOverview() {
  const objectives = [
    {
      icon: Target,
      title: 'Automate Certificate Processing',
      description: 'Transform manual 5-7 day process into automated 24-48 hour workflow'
    },
    {
      icon: Users,
      title: 'Student Self-Service Portal',
      description: 'Enable students to request and track certificates independently'
    },
    {
      icon: Shield,
      title: 'Compliance & Security',
      description: 'Ensure 100% audit compliance with digital signatures and encryption'
    },
    {
      icon: DollarSign,
      title: 'Cost Optimization',
      description: 'Reduce administrative costs by 60% using Odoo Community Edition'
    },
    {
      icon: Clock,
      title: 'Real-time Processing',
      description: 'Implement instant validation and immediate feedback systems'
    },
    {
      icon: Globe,
      title: 'Scalable Architecture',
      description: 'Support 1000+ concurrent users with room for future growth'
    }
  ]

  const technologyStack = [
    {
      category: 'Backend Framework',
      technologies: ['Odoo Community Edition', 'Python 3.8+', 'PostgreSQL Database'],
      icon: Database,
      color: 'bg-blue-500'
    },
    {
      category: 'Workflow Automation',
      technologies: ['N8N Workflow Engine', 'Node.js 16+', 'TypeScript'],
      icon: Zap,
      color: 'bg-green-500'
    },
    {
      category: 'Frontend & UI',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
      icon: Code,
      color: 'bg-purple-500'
    },
    {
      category: 'Infrastructure',
      technologies: ['Ubuntu 20.04 LTS', 'Nginx Web Server', 'Docker Containers'],
      icon: Server,
      color: 'bg-orange-500'
    },
    {
      category: 'Security & APIs',
      technologies: ['OAuth 2.0', 'JWT Tokens', 'REST APIs', 'Webhooks'],
      icon: Shield,
      color: 'bg-red-500'
    },
    {
      category: 'External Integrations',
      technologies: ['Banner Student System', 'SIRE Payment Gateway', 'Andes SCD'],
      icon: Globe,
      color: 'bg-indigo-500'
    }
  ]

  return (
    <section id="overview" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Project Overview
          </h2>
          <p className="section-subtitle max-w-4xl mx-auto">
            Comprehensive automation solution for academic certificate issuance using Odoo Community Edition 
            and N8N workflow automation. Transform your manual processes into efficient, scalable, and 
            cost-effective automated workflows.
          </p>
        </motion.div>

        {/* Project Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Project Objectives
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <objective.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{objective.title}</h4>
                <p className="text-gray-600">{objective.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Technology Stack
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologyStack.map((stack, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${stack.color} rounded-lg flex items-center justify-center mr-4`}>
                    <stack.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{stack.category}</h4>
                </div>
                <ul className="space-y-2">
                  {stack.technologies.map((tech, techIndex) => (
                    <li key={techIndex} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
} 