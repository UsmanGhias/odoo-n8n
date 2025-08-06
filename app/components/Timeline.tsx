'use client'

import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Clock, Code, Database, Globe, Shield, Zap, Settings, Rocket } from 'lucide-react'

export default function Timeline() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Foundation & Core Development',
      duration: '4 weeks',
      cost: '$3,267',
      icon: Code,
      color: 'bg-blue-500',
      tasks: [
        'Development environment setup and configuration',
        'Odoo Community Edition installation and customization',
        'N8N workflow engine deployment and optimization',
        'API communication layer development',
        'SSO and MFA implementation',
        'Student portal development with React',
        'Payment gateway integration setup',
        'PDF generation system with templates',
        'Digital signature integration',
        'Comprehensive testing and quality assurance'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Production Deployment & Integration',
      duration: '4 weeks',
      cost: '$4,267',
      icon: Rocket,
      color: 'bg-green-500',
      tasks: [
        'Production server setup and configuration',
        'External system integrations (Banner, SIRE, Andes)',
        'Complete BPM workflow implementation',
        'Advanced security features and encryption',
        'Performance optimization and load testing',
        'User acceptance testing and feedback integration',
        'Documentation and training materials creation',
        'Production deployment and go-live preparation',
        'Monitoring and logging implementation',
        'Backup and disaster recovery setup'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Support & Optimization',
      duration: '2 weeks',
      cost: '$2,266',
      icon: Settings,
      color: 'bg-purple-500',
      tasks: [
        'System monitoring and performance tuning',
        'User feedback integration and improvements',
        'Security updates and vulnerability patches',
        'Ongoing maintenance and support setup',
        'Training completion and knowledge transfer',
        'Project documentation finalization',
        'Support handover and maintenance schedule',
        'Performance benchmarking and optimization'
      ]
    }
  ]

  const milestones = [
    {
      week: 'Week 1-2',
      title: 'Environment & Core Setup',
      description: 'Development environment, Odoo-N8N integration, basic features',
      icon: Code,
      status: 'completed',
      details: 'Server setup, database configuration, basic API integration'
    },
    {
      week: 'Week 3-4',
      title: 'Advanced Features',
      description: 'Payment processing, PDF generation, digital signatures',
      icon: Database,
      status: 'completed',
      details: 'Payment gateway, PDF templates, signature integration'
    },
    {
      week: 'Week 5-6',
      title: 'Production Ready',
      description: 'Production setup, external integrations, optimization',
      icon: Globe,
      status: 'in-progress',
      details: 'External APIs, performance tuning, security hardening'
    },
    {
      week: 'Week 7-8',
      title: 'Deployment & Testing',
      description: 'Production deployment, user testing, documentation',
      icon: Shield,
      status: 'pending',
      details: 'Live deployment, user acceptance testing, training'
    },
    {
      week: 'Week 9-10',
      title: 'Support & Handover',
      description: 'System optimization, training, ongoing support',
      icon: Settings,
      status: 'pending',
      details: 'Performance optimization, knowledge transfer, support setup'
    }
  ]

  const keyDeliverables = [
    {
      phase: 'Phase 1',
      deliverables: [
        'Working Odoo-N8N integration',
        'Student portal with authentication',
        'Payment processing system',
        'PDF generation with templates',
        'Basic workflow automation'
      ]
    },
    {
      phase: 'Phase 2',
      deliverables: [
        'Production-ready system',
        'External API integrations',
        'Complete workflow automation',
        'Security implementation',
        'Performance optimization'
      ]
    },
    {
      phase: 'Phase 3',
      deliverables: [
        'Optimized production system',
        'Complete documentation',
        'Training materials',
        'Support procedures',
        'Maintenance schedule'
      ]
    }
  ]

  return (
    <section id="timeline" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Project Timeline
          </h2>
          <p className="section-subtitle max-w-4xl mx-auto">
            Complete solution delivered in 8-10 weeks with three main phases. 
            Using Odoo Community Edition reduces costs while maintaining full functionality.
          </p>
        </motion.div>

        {/* Phases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid lg:grid-cols-3 gap-8">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : index === 1 ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 ${phase.color} rounded-lg flex items-center justify-center mr-4`}>
                    <phase.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{phase.phase}</h3>
                    <p className="text-lg text-gray-600">{phase.title}</p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="font-medium">{phase.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="font-medium">{phase.cost}</span>
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {phase.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{task}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Key Milestones
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gray-300"></div>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card">
                      <div className="flex items-center mb-3">
                        <milestone.icon className={`w-5 h-5 mr-2 ${
                          milestone.status === 'completed' ? 'text-green-500' :
                          milestone.status === 'in-progress' ? 'text-blue-500' : 'text-gray-400'
                        }`} />
                        <span className="text-sm font-medium text-gray-500">{milestone.week}</span>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-gray-600 mb-2">
                        {milestone.description}
                      </p>
                      <p className="text-sm text-gray-500">
                        {milestone.details}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="relative z-10">
                    <div className={`w-4 h-4 rounded-full border-4 border-white shadow-lg ${
                      milestone.status === 'completed' ? 'bg-green-500' :
                      milestone.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                    }`}></div>
                  </div>
                  
                  {/* Empty space for alignment */}
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Key Deliverables */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Key Deliverables
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {keyDeliverables.map((deliverable, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{deliverable.phase}</h4>
                <ul className="space-y-2">
                  {deliverable.deliverables.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start justify-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">8-10</div>
            <div className="text-gray-600">Weeks Total</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">3</div>
            <div className="text-gray-600">Phases</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">$9,800</div>
            <div className="text-gray-600">Total Investment</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">80%</div>
            <div className="text-gray-600">Efficiency Gain</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 