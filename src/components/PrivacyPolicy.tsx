import React from 'react';
import { ArrowLeft, Shield, Eye, Lock, Globe, Smartphone, Heart } from 'lucide-react';

interface PrivacyPolicyProps {
  onNavigateBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onNavigateBack }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={onNavigateBack}
            className="flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Echo
          </button>
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-xl text-white/90">
            Your privacy and data security are our top priorities at Echo Self-Care Pet
          </p>
          <p className="text-sm text-white/70 mt-4">
            Last updated: January 15, 2025
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          
          {/* Introduction */}
          <section className="mb-12">
            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center mb-4">
                <Heart className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 m-0">Our Commitment to You</h2>
              </div>
              <p className="text-gray-700 m-0">
                Echo Self-Care Pet ("Echo," "we," "us," or "our") is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and related services.
              </p>
            </div>
          </section>

          {/* Information We Collect */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Eye className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Information We Collect</h2>
            </div>

            <div className="space-y-8">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information You Provide</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Account Information:</strong> Email address, username, and password when you create an account</li>
                  <li><strong>Profile Data:</strong> Optional profile information such as age range, wellness goals, and preferences</li>
                  <li><strong>Habit Data:</strong> Information about your wellness habits, progress tracking, and goal achievements</li>
                  <li><strong>Communication Data:</strong> Messages you send through our AI chat feature and global letter exchange</li>
                  <li><strong>Support Communications:</strong> Information you provide when contacting customer support</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Automatically Collected Information</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Device Information:</strong> Device type, operating system, unique device identifiers</li>
                  <li><strong>Usage Data:</strong> App usage patterns, feature interactions, session duration</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, app version, crash reports</li>
                  <li><strong>Location Data:</strong> General location information (city/region level) for community features</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Third-Party Information</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Google Sign-In:</strong> Basic profile information when you choose to sign in with Google</li>
                  <li><strong>App Store Data:</strong> Purchase and download information from Apple App Store or Google Play Store</li>
                  <li><strong>Analytics Data:</strong> Aggregated usage statistics from analytics providers</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Smartphone className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">How We Use Your Information</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Core App Functions</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Provide and maintain Echo's 3D companion experience</li>
                  <li>• Track your wellness habits and progress</li>
                  <li>• Enable AI-powered conversations with Echo</li>
                  <li>• Facilitate global letter exchange features</li>
                  <li>• Sync your data across devices</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Improvement</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Personalize your wellness experience</li>
                  <li>• Improve app performance and features</li>
                  <li>• Provide customer support</li>
                  <li>• Send important app updates and notifications</li>
                  <li>• Conduct research and analytics</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Information Sharing */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Globe className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Information Sharing and Disclosure</h2>
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-red-800 mb-2">We DO NOT sell your personal information</h3>
              <p className="text-red-700">
                Echo will never sell, rent, or trade your personal information to third parties for marketing purposes.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Limited Sharing Scenarios</h3>
                <ul className="space-y-3 text-gray-700">
                  <li><strong>Service Providers:</strong> Trusted third-party services that help us operate the app (cloud storage, analytics, customer support)</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or to protect our rights and safety</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets (with user notification)</li>
                  <li><strong>Anonymous Data:</strong> Aggregated, anonymized usage statistics for research and improvement</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Global Letter Exchange Privacy</h3>
                <p className="text-gray-700 mb-3">
                  Our global letter exchange feature is designed with privacy at its core:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Letters are completely anonymous - no personal identifiers are shared</li>
                  <li>• Only general location (country/region) is shared for matching purposes</li>
                  <li>• You can delete your letters at any time</li>
                  <li>• All letters are encrypted in transit and at rest</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Lock className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Data Security</h2>
            </div>

            <div className="bg-green-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Security Measures</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700">
                  <li>• End-to-end encryption for sensitive data</li>
                  <li>• Secure cloud storage with industry-standard protocols</li>
                  <li>• Regular security audits and updates</li>
                  <li>• Multi-factor authentication options</li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li>• Data minimization practices</li>
                  <li>• Secure API communications</li>
                  <li>• Regular backup and disaster recovery</li>
                  <li>• Employee access controls and training</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Privacy Rights</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Access and Control</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• View and download your personal data</li>
                  <li>• Update or correct your information</li>
                  <li>• Delete your account and data</li>
                  <li>• Opt-out of non-essential communications</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Regional Rights</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• GDPR rights for EU users</li>
                  <li>• CCPA rights for California residents</li>
                  <li>• Right to data portability</li>
                  <li>• Right to restrict processing</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Children's Privacy */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Children's Privacy</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-xl p-6">
              <p className="text-gray-700 mb-4">
                Echo is designed for users aged 13 and older. We do not knowingly collect personal information from children under 13. If we discover that we have collected information from a child under 13, we will delete it immediately.
              </p>
              <p className="text-gray-700">
                Parents who believe their child has provided information to us should contact us immediately at privacy@echoselfcare.app.
              </p>
            </div>
          </section>

          {/* International Transfers */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">International Data Transfers</h2>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">
                Echo operates globally and may transfer your information to countries other than your own. We ensure appropriate safeguards are in place for international transfers, including:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Standard Contractual Clauses approved by the European Commission</li>
                <li>• Adequacy decisions for certain countries</li>
                <li>• Certification schemes and codes of conduct</li>
                <li>• Your explicit consent where required</li>
              </ul>
            </div>
          </section>

          {/* Changes to Policy */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Changes to This Privacy Policy</h2>
            <div className="bg-blue-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for legal, operational, or regulatory reasons. We will notify you of any material changes by:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li>• Sending an email notification to your registered email address</li>
                <li>• Displaying a prominent notice in the app</li>
                <li>• Updating the "Last updated" date at the top of this policy</li>
              </ul>
              <p className="text-gray-700">
                Your continued use of Echo after any changes indicates your acceptance of the updated Privacy Policy.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
              <p className="text-gray-700 mb-6">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">General Inquiries</h3>
                  <p className="text-gray-700">
                    Email: privacy@echoselfcare.app<br />
                    Response time: Within 48 hours
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Data Protection Officer</h3>
                  <p className="text-gray-700">
                    Email: dpo@echoselfcare.app<br />
                    For GDPR and data protection matters
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Echo Self-Care Pet is committed to resolving privacy concerns promptly and transparently. We value your trust and are here to help with any questions about your data and privacy.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;