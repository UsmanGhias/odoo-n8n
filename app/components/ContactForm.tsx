'use client'

import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Globe,
  ExternalLink
} from 'lucide-react'

export default function ContactForm() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'usman.ghias@example.com',
      description: 'Get in touch for project discussions'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Available for urgent inquiries'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Remote / Worldwide',
      description: 'Working remotely with global clients'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Within 24 hours',
      description: 'Quick response guaranteed'
    }
  ]

  const quickFacts = [
    {
      fact: '3+ Years',
      description: 'N8N Workflow Experience'
    },
    {
      fact: '5+ Years',
      description: 'Odoo Development'
    },
    {
      fact: '20+',
      description: 'Successful Projects'
    },
    {
      fact: '100%',
      description: 'Client Satisfaction'
    }
  ]

  const portfolio = {
    url: 'usman.codcrafters.org',
    description: 'View my portfolio and previous work'
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Project Information
          </h2>
          <p className="section-subtitle">
            Complete automation solution for academic certificate issuance. 
            Ready to transform your manual processes into efficient, scalable workflows.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Developer Information
            </h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{info.title}</h4>
                    <p className="text-gray-900 font-medium">{info.value}</p>
                    <p className="text-gray-600 text-sm">{info.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Portfolio Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Portfolio</h4>
                  <div className="flex items-center">
                    <ExternalLink className="w-4 h-4 text-primary-600 mr-2" />
                    <a 
                      href={`https://${portfolio.url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 font-medium hover:underline"
                    >
                      {portfolio.url}
                    </a>
                  </div>
                  <p className="text-gray-600 text-sm">{portfolio.description}</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Facts */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Me?</h4>
              <div className="grid grid-cols-2 gap-4">
                {quickFacts.map((fact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="text-2xl font-bold text-primary-600 mb-1">{fact.fact}</div>
                    <div className="text-sm text-gray-600">{fact.description}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Project Summary
            </h3>
            
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="card"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Investment</h4>
                <div className="text-3xl font-bold text-primary-600 mb-2">$9,800 USD</div>
                <p className="text-gray-600">Complete solution with single developer approach</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className="card"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Timeline</h4>
                <div className="text-3xl font-bold text-green-600 mb-2">8-10 Weeks</div>
                <p className="text-gray-600">Three phases with detailed milestones</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
                className="card"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Technology</h4>
                <div className="text-xl font-bold text-blue-600 mb-2">Odoo + N8N</div>
                <p className="text-gray-600">Community Edition with workflow automation</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
                className="card"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Efficiency Gain</h4>
                <div className="text-3xl font-bold text-purple-600 mb-2">80%</div>
                <p className="text-gray-600">Processing time reduction from 5-7 days to 24-48 hours</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 