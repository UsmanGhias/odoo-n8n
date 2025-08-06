'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Zap, 
  FileText, 
  Users, 
  Database, 
  Globe,
  Lock,
  QrCode,
  Mail,
  CreditCard,
  CheckCircle,
  BarChart3
} from 'lucide-react'

export default function TechnicalFeatures() {
  const features = [
    {
      icon: Shield,
      title: 'Single Sign-On (SSO)',
      description: 'Centralized authentication with OAuth 2.0 and JWT tokens',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Lock,
      title: 'Multi-Factor Authentication',
      description: 'TOTP-based MFA with QR codes and backup options',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Users,
      title: 'Student Portal',
      description: 'Self-service portal for certificate requests and tracking',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: FileText,
      title: 'Dynamic PDF Generation',
      description: 'HTML templates with QR codes and digital signatures',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: QrCode,
      title: 'QR Code Validation',
      description: 'Embedded QR codes for certificate authenticity verification',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: CreditCard,
      title: 'Payment Processing',
      description: 'Secure payment gateway integration with webhook handling',
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      icon: Mail,
      title: 'Email Automation',
      description: 'Automated email notifications and certificate delivery',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: Database,
      title: 'Audit Trail',
      description: 'Comprehensive logging and compliance tracking',
      color: 'bg-yellow-100 text-yellow-600'
    }
  ]

  const integrations = [
    {
      name: 'Banner Student System',
      description: 'Academic status validation and student data',
      status: 'API Integration'
    },
    {
      name: 'SIRE Payment Gateway',
      description: 'Secure payment processing and webhooks',
      status: 'Payment Integration'
    },
    {
      name: 'Andes SCD',
      description: 'Digital signature and certificate signing',
      status: 'Signature Service'
    },
    {
      name: 'Email Services',
      description: 'SMTP integration for automated notifications',
      status: 'Communication'
    }
  ]

  const securityFeatures = [
    'AES-256 encryption for data at rest',
    'TLS 1.3 for data in transit',
    'OAuth 2.0 and JWT token management',
    'Rate limiting and DDoS protection',
    'Input validation and sanitization',
    'Comprehensive audit logging',
    'Regular security updates',
    'Penetration testing'
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Technical Features
          </h2>
          <p className="section-subtitle">
            Comprehensive technical solution with enterprise-grade security, 
            scalability, and compliance features.
          </p>
        </motion.div>

        {/* Core Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Core Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            External Integrations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {integration.name}
                    </h4>
                    <p className="text-gray-600">
                      {integration.description}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
                    {integration.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Security & Compliance
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h4 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                Security Features
              </h4>
              <div className="grid gap-3">
                {securityFeatures.slice(0, 4).map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card">
              <h4 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
                Performance & Scalability
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Response Time</span>
                  <span className="font-semibold text-green-600">&lt; 3 seconds</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">System Uptime</span>
                  <span className="font-semibold text-green-600">99.9%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Concurrent Users</span>
                  <span className="font-semibold text-green-600">1000+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Error Rate</span>
                  <span className="font-semibold text-green-600">&lt; 1%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Technology Stack
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-orange-600 font-bold">O</span>
                </div>
                Odoo Community Edition
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Python 3.8+</li>
                <li>• PostgreSQL Database</li>
                <li>• REST API Framework</li>
                <li>• Custom Modules</li>
                <li>• Web Framework</li>
              </ul>
            </div>
            
            <div className="card">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-bold">N</span>
                </div>
                N8N Workflow Engine
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Node.js 16+</li>
                <li>• TypeScript</li>
                <li>• Webhook Management</li>
                <li>• API Integrations</li>
                <li>• Workflow Automation</li>
              </ul>
            </div>
            
            <div className="card">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600 font-bold">I</span>
                </div>
                Infrastructure
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Ubuntu 20.04 LTS</li>
                <li>• Nginx Web Server</li>
                <li>• SSL/TLS Encryption</li>
                <li>• Redis Caching</li>
                <li>• Docker Containers</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 