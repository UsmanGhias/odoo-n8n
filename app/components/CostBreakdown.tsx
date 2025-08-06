'use client'

import { motion } from 'framer-motion'
import { 
  DollarSign, 
  Clock, 
  Users, 
  Server, 
  Shield, 
  FileText,
  CheckCircle,
  TrendingUp,
  User
} from 'lucide-react'

export default function CostBreakdown() {
  const developmentCosts = [
    {
      phase: 'Phase 1 (Foundation)',
      hours: 88,
      rate: 37,
      cost: 3256,
      description: 'Environment setup, core development, and testing'
    },
    {
      phase: 'Phase 2 (Production)',
      hours: 115,
      rate: 37,
      cost: 4255,
      description: 'Production deployment and external integrations'
    },
    {
      phase: 'Phase 3 (Support)',
      hours: 61,
      rate: 37,
      cost: 2257,
      description: 'Post-deployment support and optimization'
    }
  ]

  const developerInfo = {
    name: 'Usman Ghias',
    role: 'Senior Odoo Developer & N8N Specialist',
    rate: 37,
    totalHours: 264,
    totalCost: 9768,
    experience: '5+ years Odoo & N8N experience',
    portfolio: 'usman.codcrafters.org'
  }

  const savings = [
    {
      icon: DollarSign,
      title: '70% License Savings',
      description: 'Using Odoo Community Edition instead of Enterprise',
      amount: '$42,000/year'
    },
    {
      icon: Clock,
      title: '80% Time Savings',
      description: 'Automated processing vs manual handling',
      amount: '5-7 days → 24-48 hours'
    },
    {
      icon: Users,
      title: '60% Cost Reduction',
      description: 'Reduced administrative overhead',
      amount: '$100 → $40 per request'
    }
  ]

  const totalDevelopment = developmentCosts.reduce((sum, item) => sum + item.cost, 0)

  return (
    <section id="cost" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Investment & Cost Breakdown
          </h2>
          <p className="section-subtitle">
            Transparent pricing with significant cost savings using Odoo Community Edition. 
            Total investment: $9,800 USD with single developer approach.
          </p>
        </motion.div>

        {/* Developer Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Developer Information
          </h3>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mr-6">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900">{developerInfo.name}</h3>
                    <p className="text-xl text-gray-600">{developerInfo.role}</p>
                    <p className="text-gray-500">{developerInfo.experience}</p>
                    <p className="text-primary-600 font-medium">Portfolio: {developerInfo.portfolio}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-600">${developerInfo.totalCost.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{developerInfo.totalHours}h × ${developerInfo.rate}/hr</div>
                </div>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Duration: {developerInfo.totalHours / 20} weeks</span>
                <span>Rate: ${developerInfo.rate}/hour</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Development Costs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Development Investment
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {developmentCosts.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : index === 1 ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{item.phase}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">${item.cost.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">{item.hours}h × ${item.rate}/hr</div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Duration: {item.hours / 20} weeks</span>
                  <span>Rate: ${item.rate}/hour</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-primary-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              ${totalDevelopment.toLocaleString()}
            </div>
            <div className="text-gray-600">Total Development Investment</div>
            <div className="text-sm text-gray-500 mt-2">264 hours at $37/hour</div>
          </div>
        </motion.div>

        {/* Cost Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Total Cost of Ownership
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                ${totalDevelopment.toLocaleString()}
              </div>
              <div className="text-gray-600 mb-4">Development Cost</div>
              <div className="text-sm text-gray-500">
                Single developer approach
              </div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                $232
              </div>
              <div className="text-gray-600 mb-4">Additional Costs</div>
              <div className="text-sm text-gray-500">
                Infrastructure & setup
              </div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                $9,800
              </div>
              <div className="text-gray-600 mb-4">Total Investment</div>
              <div className="text-sm text-gray-500">
                Complete solution cost
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cost Savings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Significant Cost Savings
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {savings.map((saving, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <saving.icon className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {saving.title}
                </h4>
                <p className="text-gray-600 mb-4">
                  {saving.description}
                </p>
                <div className="text-xl font-bold text-green-600">
                  {saving.amount}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
} 