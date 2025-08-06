'use client'

import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Clock, 
  Users, 
  CheckCircle, 
  DollarSign,
  BarChart3,
  Shield,
  Zap
} from 'lucide-react'

export default function SuccessMetrics() {
  const performanceMetrics = [
    {
      metric: 'Process Efficiency',
      target: '80% reduction',
      measurement: 'Before/after processing time',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      metric: 'User Satisfaction',
      target: '>90% positive feedback',
      measurement: 'User surveys and feedback',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      metric: 'System Availability',
      target: '99.9% uptime',
      measurement: 'Monitoring tools and logs',
      icon: Shield,
      color: 'text-purple-600'
    },
    {
      metric: 'Error Rate',
      target: '<1% failed transactions',
      measurement: 'System logs and analytics',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      metric: 'Response Time',
      target: '<3 seconds',
      measurement: 'Performance testing',
      icon: Zap,
      color: 'text-orange-600'
    },
    {
      metric: 'Concurrent Users',
      target: '1000+ simultaneous',
      measurement: 'Load testing and monitoring',
      icon: Users,
      color: 'text-indigo-600'
    }
  ]

  const businessImpact = [
    {
      metric: 'Processing Time',
      before: '5-7 days',
      after: '24-48 hours',
      improvement: '80% faster',
      icon: Clock,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      metric: 'Administrative Costs',
      before: '$100/request',
      after: '$40/request',
      improvement: '60% reduction',
      icon: DollarSign,
      color: 'bg-green-100 text-green-600'
    },
    {
      metric: 'User Self-Service',
      before: '0%',
      after: '95%',
      improvement: 'Complete automation',
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      metric: 'Audit Compliance',
      before: 'Manual',
      after: '100% automated',
      improvement: 'Full compliance',
      icon: CheckCircle,
      color: 'bg-orange-100 text-orange-600'
    }
  ]

  const kpis = [
    {
      title: 'Certificate Requests',
      value: '1000+',
      description: 'Monthly processed requests',
      trend: '+15%',
      color: 'text-blue-600'
    },
    {
      title: 'Processing Time',
      value: '24-48h',
      description: 'Average processing time',
      trend: '-80%',
      color: 'text-green-600'
    },
    {
      title: 'Cost Savings',
      value: '$60K',
      description: 'Annual cost reduction',
      trend: '+60%',
      color: 'text-purple-600'
    },
    {
      title: 'User Satisfaction',
      value: '95%',
      description: 'Positive feedback rate',
      trend: '+25%',
      color: 'text-orange-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Success Metrics
          </h2>
          <p className="section-subtitle">
            Clear, measurable success criteria with performance targets and business impact metrics. 
            Our solution delivers quantifiable improvements across all key areas.
          </p>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Performance Targets
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <metric.icon className={`w-6 h-6 mr-3 ${metric.color}`} />
                  <h4 className="text-lg font-semibold text-gray-900">{metric.metric}</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Target:</span>
                    <span className="font-semibold text-green-600">{metric.target}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Measurement:</span>
                    <span className="text-sm text-gray-500">{metric.measurement}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Business Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Business Impact
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {businessImpact.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${impact.color} rounded-full flex items-center justify-center mr-4`}>
                    <impact.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{impact.metric}</h4>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Before</div>
                    <div className="text-lg font-semibold text-gray-600">{impact.before}</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">After</div>
                    <div className="text-lg font-semibold text-green-600">{impact.after}</div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
                  <div className="text-sm font-medium text-green-800">{impact.improvement}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* KPI Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Key Performance Indicators
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className={`text-3xl font-bold mb-2 ${kpi.color}`}>
                  {kpi.value}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {kpi.title}
                </h4>
                <p className="text-gray-600 text-sm mb-3">
                  {kpi.description}
                </p>
                <div className={`text-sm font-medium ${kpi.color}`}>
                  {kpi.trend} vs previous
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ROI Calculation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Return on Investment
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">$15K-$20K</div>
              <div className="text-gray-600 mb-4">Initial Investment</div>
              <div className="text-sm text-gray-500">
                One-time development cost
              </div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">$60K</div>
              <div className="text-gray-600 mb-4">Annual Savings</div>
              <div className="text-sm text-gray-500">
                Reduced administrative costs
              </div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">300%</div>
              <div className="text-gray-600 mb-4">ROI (Year 1)</div>
              <div className="text-sm text-gray-500">
                Return on investment ratio
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 