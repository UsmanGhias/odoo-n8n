'use client'

import { motion } from 'framer-motion'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  Shield,
  Users,
  Database
} from 'lucide-react'

export default function RiskAssessment() {
  const technicalRisks = [
    {
      risk: 'API Integration Issues',
      probability: 'Medium',
      impact: 'High',
      mitigation: 'Comprehensive testing and fallback mechanisms',
      icon: Database,
      color: 'text-red-600'
    },
    {
      risk: 'Performance Bottlenecks',
      probability: 'Low',
      impact: 'Medium',
      mitigation: 'Load testing and optimization',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      risk: 'Security Vulnerabilities',
      probability: 'Low',
      impact: 'High',
      mitigation: 'Regular security audits and updates',
      icon: Shield,
      color: 'text-red-600'
    },
    {
      risk: 'Data Migration Issues',
      probability: 'Medium',
      impact: 'Medium',
      mitigation: 'Incremental migration with rollback capability',
      icon: Database,
      color: 'text-yellow-600'
    }
  ]

  const projectRisks = [
    {
      risk: 'Timeline Delays',
      probability: 'Medium',
      impact: 'Medium',
      mitigation: 'Agile methodology with regular checkpoints',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      risk: 'Scope Creep',
      probability: 'Medium',
      impact: 'Medium',
      mitigation: 'Clear change management process',
      icon: Users,
      color: 'text-yellow-600'
    },
    {
      risk: 'Resource Availability',
      probability: 'Low',
      impact: 'High',
      mitigation: 'Backup resources identified',
      icon: Users,
      color: 'text-red-600'
    },
    {
      risk: 'Budget Overruns',
      probability: 'Low',
      impact: 'Medium',
      mitigation: 'Fixed-price model with clear deliverables',
      icon: DollarSign,
      color: 'text-yellow-600'
    }
  ]

  const mitigationStrategies = [
    {
      title: 'Comprehensive Testing',
      description: 'Unit, integration, and end-to-end testing at each phase',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Regular Checkpoints',
      description: 'Weekly progress reviews and milestone validations',
      icon: Clock,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Security First',
      description: 'Security audits and penetration testing throughout development',
      icon: Shield,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Backup Plans',
      description: 'Alternative approaches and fallback mechanisms for critical components',
      icon: AlertTriangle,
      color: 'bg-orange-100 text-orange-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Risk Assessment & Mitigation
          </h2>
          <p className="section-subtitle">
            Comprehensive risk analysis with proven mitigation strategies. 
            Our approach minimizes risks while ensuring project success.
          </p>
        </motion.div>

        {/* Technical Risks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Technical Risks
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {technicalRisks.map((risk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-start mb-4">
                  <risk.icon className={`w-6 h-6 mr-3 ${risk.color}`} />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{risk.risk}</h4>
                    <div className="flex space-x-4 mb-3">
                      <span className="text-sm">
                        <span className="font-medium">Probability:</span> {risk.probability}
                      </span>
                      <span className="text-sm">
                        <span className="font-medium">Impact:</span> {risk.impact}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm font-medium text-gray-900 mb-1">Mitigation:</div>
                  <div className="text-sm text-gray-600">{risk.mitigation}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Project Risks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Project Risks
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {projectRisks.map((risk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-start mb-4">
                  <risk.icon className={`w-6 h-6 mr-3 ${risk.color}`} />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{risk.risk}</h4>
                    <div className="flex space-x-4 mb-3">
                      <span className="text-sm">
                        <span className="font-medium">Probability:</span> {risk.probability}
                      </span>
                      <span className="text-sm">
                        <span className="font-medium">Impact:</span> {risk.impact}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm font-medium text-gray-900 mb-1">Mitigation:</div>
                  <div className="text-sm text-gray-600">{risk.mitigation}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mitigation Strategies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Mitigation Strategies
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mitigationStrategies.map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className={`w-16 h-16 ${strategy.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <strategy.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {strategy.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {strategy.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Risk Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Risk Matrix
          </h3>
          <div className="card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Risk Level</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Probability</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Impact</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Mitigation Priority</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">High</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">API Integration Issues</td>
                    <td className="py-3 px-4 text-gray-600">Security Vulnerabilities</td>
                    <td className="py-3 px-4 text-gray-600">Immediate</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Medium</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">Timeline Delays</td>
                    <td className="py-3 px-4 text-gray-600">Performance Bottlenecks</td>
                    <td className="py-3 px-4 text-gray-600">High</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Low</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">Budget Overruns</td>
                    <td className="py-3 px-4 text-gray-600">Resource Availability</td>
                    <td className="py-3 px-4 text-gray-600">Medium</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 