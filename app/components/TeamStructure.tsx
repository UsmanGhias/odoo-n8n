'use client'

import { motion } from 'framer-motion'
import { 
  User, 
  Code, 
  Database, 
  Globe, 
  Shield,
  Clock,
  DollarSign,
  ExternalLink
} from 'lucide-react'

export default function TeamStructure() {
  const team = [
    {
      role: 'Lead Developer',
      name: 'Usman Ghias',
      hours: 264,
      rate: 37,
      cost: 9768,
      description: 'Senior Odoo Developer & N8N Specialist - End-to-end project delivery',
      icon: User,
      color: 'bg-blue-500',
      portfolio: 'usman.codcrafters.org'
    }
  ]

  const expertise = [
    {
      title: 'N8N Workflow Automation',
      description: '3+ years experience designing and deploying complex workflows',
      icon: Globe,
      color: 'bg-green-500'
    },
    {
      title: 'Odoo Development',
      description: 'Custom module development, API integration, and system optimization',
      icon: Code,
      color: 'bg-purple-500'
    },
    {
      title: 'System Integration',
      description: 'Seamless integration between multiple platforms and services',
      icon: Database,
      color: 'bg-orange-500'
    },
    {
      title: 'Cloud Deployment',
      description: 'Experience with AWS, DigitalOcean, and Vercel deployments',
      icon: Shield,
      color: 'bg-red-500'
    }
  ]

  const recentProjects = [
    {
      project: 'Automated Student Registration System',
      description: 'N8N and Odoo integration for educational institutions',
      technologies: 'N8N, Odoo, React, PostgreSQL'
    },
    {
      project: 'Payment Gateway Integration',
      description: 'Secure payment processing for academic services',
      technologies: 'SIRE API, Webhooks, Digital Signatures'
    },
    {
      project: 'Document Automation System',
      description: 'Dynamic PDF generation with digital signatures',
      technologies: 'PDF Generation, QR Codes, Email Automation'
    },
    {
      project: 'Real-time Notification System',
      description: 'Automated notifications for academic processes',
      technologies: 'WebSockets, Email, SMS, Push Notifications'
    }
  ]

  const servers = [
    {
      name: 'N8N Server',
      url: 'n8n.codcrafters.org',
      description: 'Production N8N workflow automation server'
    },
    {
      name: 'Odoo-N8N Server',
      url: 'odoo-n8n.codcrafters.org',
      description: 'Integrated Odoo and N8N development server'
    }
  ]

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About the Developer
          </h2>
          <p className="section-subtitle">
            Meet Usman Ghias - Senior Odoo Developer & N8N Specialist with proven expertise 
            in workflow automation and system integration.
          </p>
        </motion.div>

        {/* Main Developer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className={`w-16 h-16 ${member.color} rounded-lg flex items-center justify-center mr-6`}>
                      <member.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900">{member.role}</h3>
                      <p className="text-xl text-gray-600">{member.name}</p>
                      <p className="text-gray-500">{member.description}</p>
                      <div className="flex items-center mt-2">
                        <ExternalLink className="w-4 h-4 text-primary-600 mr-2" />
                        <a 
                          href={`https://${member.portfolio}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary-600 font-medium hover:underline"
                        >
                          {member.portfolio}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary-600">${member.cost.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">{member.hours}h × ${member.rate}/hr</div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Duration: {member.hours / 20} weeks</span>
                  <span>Rate: ${member.rate}/hour</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Core Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Core Expertise
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {expertise.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${skill.color} rounded-lg flex items-center justify-center mr-4`}>
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{skill.title}</h4>
                </div>
                <p className="text-gray-600">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Recent Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {recentProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{project.project}</h4>
                <p className="text-gray-600 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.split(', ').map((tech, techIndex) => (
                    <span key={techIndex} className="px-2 py-1 bg-primary-100 text-primary-600 rounded-full text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Server Infrastructure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Server Infrastructure
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {servers.map((server, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{server.name}</h4>
                    <p className="text-gray-600">{server.description}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <ExternalLink className="w-4 h-4 text-primary-600 mr-2" />
                  <a 
                    href={`https://${server.url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-600 font-medium hover:underline"
                  >
                    {server.url}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
} 