'use client'

import { motion } from 'framer-motion'
import { 
  User, 
  Shield, 
  FileText, 
  CreditCard, 
  CheckCircle, 
  Mail,
  ArrowRight,
  Clock,
  AlertCircle
} from 'lucide-react'

export default function ProcessFlow() {
  const steps = [
    {
      step: 1,
      title: 'Student Access',
      description: 'Student logs into portal with SSO/MFA',
      icon: User,
      color: 'bg-blue-500',
      details: [
        'Single Sign-On authentication',
        'Multi-Factor Authentication',
        'Student identity validation',
        'Portal access granted'
      ]
    },
    {
      step: 2,
      title: 'Request Submission',
      description: 'Student submits certificate request form',
      icon: FileText,
      color: 'bg-green-500',
      details: [
        'Certificate type selection',
        'Student details confirmation',
        'Program information validation',
        'Request form submission'
      ]
    },
    {
      step: 3,
      title: 'Academic Validation',
      description: 'System validates academic requirements',
      icon: CheckCircle,
      color: 'bg-purple-500',
      details: [
        'Banner API integration',
        'Academic status check',
        'Requirements validation',
        'Compliance verification'
      ]
    },
    {
      step: 4,
      title: 'Payment Processing',
      description: 'Secure payment gateway integration',
      icon: CreditCard,
      color: 'bg-orange-500',
      details: [
        'SIRE payment gateway',
        'Secure payment processing',
        'Transaction validation',
        'Payment confirmation'
      ]
    },
    {
      step: 5,
      title: 'Certificate Generation',
      description: 'Dynamic PDF with digital signatures',
      icon: FileText,
      color: 'bg-red-500',
      details: [
        'PDF template generation',
        'QR code embedding',
        'Digital signature application',
        'Certificate finalization'
      ]
    },
    {
      step: 6,
      title: 'Delivery & Storage',
      description: 'Email delivery and secure storage',
      icon: Mail,
      color: 'bg-indigo-500',
      details: [
        'Email automation',
        'Certificate delivery',
        'Secure storage',
        'Audit trail logging'
      ]
    }
  ]

  const decisionPoints = [
    {
      condition: 'Academic Requirements Met?',
      yes: 'Proceed to Payment',
      no: 'Send Rejection Email',
      icon: CheckCircle
    },
    {
      condition: 'Payment Successful?',
      yes: 'Generate Certificate',
      no: 'Payment Failed Notification',
      icon: CreditCard
    },
    {
      condition: 'Certificate Generated?',
      yes: 'Send to Student',
      no: 'Error Handling',
      icon: FileText
    }
  ]

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Process Flow
          </h2>
          <p className="section-subtitle">
            Complete automated workflow from student request to certificate delivery. 
            Each step is fully automated with human oversight only when needed.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-6"
              >
                {/* Step Number */}
                <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <div className="card">
                    <div className="flex items-center mb-4">
                      <step.icon className="w-6 h-6 text-gray-600 mr-3" />
                      <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="flex items-center justify-center w-12">
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Decision Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Decision Points
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {decisionPoints.map((decision, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <decision.icon className="w-6 h-6 text-primary-600 mr-3" />
                  <h4 className="text-lg font-semibold text-gray-900">Decision Point</h4>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900 mb-1">{decision.condition}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-green-50 rounded border border-green-200">
                      <div className="text-xs text-green-600 font-medium">YES</div>
                      <div className="text-sm text-gray-700">{decision.yes}</div>
                    </div>
                    <div className="p-2 bg-red-50 rounded border border-red-200">
                      <div className="text-xs text-red-600 font-medium">NO</div>
                      <div className="text-sm text-gray-700">{decision.no}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Process Benefits
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">80% Faster</h4>
              <p className="text-gray-600 text-sm">
                Processing time reduced from 5-7 days to 24-48 hours
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">95% Automated</h4>
              <p className="text-gray-600 text-sm">
                Most requests handled automatically without human intervention
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">100% Secure</h4>
              <p className="text-gray-600 text-sm">
                End-to-end encryption and digital signatures
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Error Handling</h4>
              <p className="text-gray-600 text-sm">
                Comprehensive error handling and fallback mechanisms
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 