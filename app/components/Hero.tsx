'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, Users, Server, Zap, Shield } from 'lucide-react'

export default function Hero() {
  const benefits = [
    { icon: Clock, value: '80% Faster', label: 'Processing Time' },
    { icon: Users, value: '1000+', label: 'Concurrent Users' },
    { icon: Shield, value: '100%', label: 'Compliance' },
    { icon: Zap, value: '24/7', label: 'Automation' },
  ]

  const serverInfo = [
    { icon: Server, label: 'N8N Server', value: 'n8n.codcrafters.org' },
    { icon: Server, label: 'Odoo-N8N Server', value: 'odoo-n8n.codcrafters.org' }
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-blue-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl animate-bounce-slow"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-bounce-slow animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-bounce-slow animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Transform Your
              <span className="text-gradient block">Academic Certificate</span>
              <span className="text-4xl md:text-5xl text-gray-700">Process</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Complete automation solution that transforms your manual 5-7 day certificate 
              process into an efficient 24-48 hour automated workflow using 
              <span className="font-semibold text-primary-600"> Odoo Community Edition </span>
              and <span className="font-semibold text-primary-600">N8N workflow automation</span>
            </p>

            <div className="mb-8">
              <div className="inline-flex items-center bg-white rounded-full px-6 py-3 shadow-lg">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">U</span>
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-600">Developed by</div>
                  <div className="text-lg font-semibold text-gray-900">Usman Ghias</div>
                  <div className="text-sm text-primary-600">Senior Odoo Developer & N8N Specialist</div>
                </div>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Why Choose This Solution?
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <benefit.icon className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {benefit.value}
                      </div>
                      <div className="text-sm text-gray-600">
                        {benefit.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Server Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Production Infrastructure
              </h3>
              <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {serverInfo.map((server, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="bg-white rounded-lg p-4 shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <a 
                      href={`https://${server.value}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="flex items-center justify-center">
                        <server.icon className="w-5 h-5 text-primary-600 mr-2" />
                        <span className="text-sm text-gray-600">{server.label}:</span>
                        <span className="text-sm font-semibold text-gray-900 ml-2">{server.value}</span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a 
                href="https://n8n.codcrafters.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center"
              >
                View N8N Server
                <ArrowRight className="ml-2 inline" size={20} />
              </a>
              <a 
                href="https://usman.codcrafters.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary text-lg px-8 py-4 flex items-center justify-center"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>

          {/* Process Overview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              From Manual to Automated
            </h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-red-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Current Process</h4>
                <p className="text-gray-600 text-sm">
                  5-7 days manual processing with multiple touchpoints and delays
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-yellow-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Solution</h4>
                <p className="text-gray-600 text-sm">
                  Automated 24-48 hour processing with real-time tracking and validation
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Result</h4>
                <p className="text-gray-600 text-sm">
                  80% efficiency improvement with 100% compliance and audit trail
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 