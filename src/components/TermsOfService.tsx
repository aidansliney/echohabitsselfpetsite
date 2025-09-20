import React from 'react';
import { ArrowLeft, FileText, Shield, Gavel, AlertTriangle, Users, Smartphone } from 'lucide-react';

interface TermsOfServiceProps {
  onNavigateBack: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onNavigateBack }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={onNavigateBack}
            className="flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Echo
          </button>
          <div className="flex items-center space-x-3 mb-4">
            <FileText className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-xl text-white/90">
            Please read these terms carefully before using Echo Self-Care Pet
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
            <div className="bg-purple-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center mb-4">
                <Gavel className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 m-0">Agreement to Terms</h2>
              </div>
              <p className="text-gray-700 m-0">
                These Terms of Service ("Terms") constitute a legally binding agreement between you and Echo Self-Care Pet ("Echo," "we," "us," or "our") regarding your use of the Echo mobile application and related services. By downloading, installing, or using Echo, you agree to be bound by these Terms.
              </p>
            </div>
          </section>

          {/* Acceptance and Eligibility */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Acceptance and Eligibility</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Age Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• You must be at least 13 years old to use Echo</li>
                  <li>• Users between 13-17 must have parental consent</li>
                  <li>• We reserve the right to verify age and request documentation</li>
                  <li>• Accounts created by users under 13 will be terminated immediately</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Legal Capacity</h3>
                <p className="text-gray-700 mb-3">By using Echo, you represent and warrant that:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• You have the legal capacity to enter into this agreement</li>
                  <li>• You are not prohibited from using the service under applicable law</li>
                  <li>• All information you provide is accurate and truthful</li>
                  <li>• You will comply with all applicable laws and regulations</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Description of Service */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Smartphone className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Description of Service</h2>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What Echo Provides</h3>
              <p className="text-gray-700 mb-4">
                Echo is a wellness and habit-tracking mobile application that features:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700">
                  <li>• Interactive 3D fox companion (Echo)</li>
                  <li>• Habit tracking and progress monitoring</li>
                  <li>• AI-powered conversations and coaching</li>
                  <li>• Guided wellness activities and meditation</li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li>• Global anonymous letter exchange</li>
                  <li>• Cloud synchronization across devices</li>
                  <li>• Premium features and customization options</li>
                  <li>• Community features and social connections</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
              <p className="text-yellow-700">
                Echo is designed for wellness and self-care support. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns.
              </p>
            </div>
          </section>

          {/* User Accounts */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">User Accounts and Registration</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Account Creation</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• You may create an account using email or Google Sign-In</li>
                  <li>• You are responsible for maintaining account security</li>
                  <li>• You must provide accurate and current information</li>
                  <li>• One account per person - multiple accounts are prohibited</li>
                  <li>• You must notify us immediately of any security breaches</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Account Responsibilities</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Keep your login credentials confidential</li>
                  <li>• You are liable for all activities under your account</li>
                  <li>• Update your information when it changes</li>
                  <li>• Use strong passwords and enable security features</li>
                  <li>• Log out from shared or public devices</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Acceptable Use */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Acceptable Use Policy</h2>
            </div>

            <div className="bg-green-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Permitted Uses</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Use Echo for personal wellness and self-care purposes</li>
                <li>• Share encouraging and supportive content in global letters</li>
                <li>• Engage respectfully with community features</li>
                <li>• Provide feedback to help improve the service</li>
                <li>• Use premium features in accordance with your subscription</li>
              </ul>
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-red-800 mb-4">Prohibited Activities</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-red-700">
                  <li>• Harassment, bullying, or threatening behavior</li>
                  <li>• Sharing harmful, illegal, or inappropriate content</li>
                  <li>• Attempting to hack, reverse engineer, or exploit the app</li>
                  <li>• Creating fake accounts or impersonating others</li>
                  <li>• Spamming or sending unsolicited communications</li>
                </ul>
                <ul className="space-y-2 text-red-700">
                  <li>• Violating intellectual property rights</li>
                  <li>• Distributing malware or harmful code</li>
                  <li>• Using the service for commercial purposes without permission</li>
                  <li>• Circumventing security measures or access controls</li>
                  <li>• Sharing personal information of other users</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Global Letter Exchange */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <Users className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Global Letter Exchange Guidelines</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Letter Content Guidelines</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">✓ Encouraged Content</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Personal wellness experiences</li>
                      <li>• Encouragement and support</li>
                      <li>• Positive life reflections</li>
                      <li>• Gratitude and mindfulness</li>
                      <li>• Overcoming challenges</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">✗ Prohibited Content</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Personal identifying information</li>
                      <li>• Harmful or triggering content</li>
                      <li>• Commercial or promotional material</li>
                      <li>• Inappropriate or explicit content</li>
                      <li>• Requests for personal contact</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Privacy and Safety</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• All letters are anonymous and cannot be traced back to specific users</li>
                  <li>• We moderate content to ensure safety and appropriateness</li>
                  <li>• Users can report inappropriate letters for review</li>
                  <li>• Repeated violations may result in feature restrictions or account suspension</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Subscription and Payments */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Subscription and Payment Terms</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Echo Plus Subscription</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Monthly subscription: $4.99/month</li>
                  <li>• 7-day free trial for new subscribers</li>
                  <li>• Automatic renewal unless cancelled</li>
                  <li>• Cancel anytime through your app store account</li>
                  <li>• Refunds subject to app store policies</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Payment Processing</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Payments processed through Apple App Store or Google Play Store</li>
                  <li>• Billing handled by your chosen app store</li>
                  <li>• Price changes will be communicated 30 days in advance</li>
                  <li>• Failed payments may result in service suspension</li>
                  <li>• No refunds for partial subscription periods</li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Cancellation Policy</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Cancel your subscription anytime through your app store settings</li>
                  <li>• Cancellation takes effect at the end of the current billing period</li>
                  <li>• You retain access to premium features until the subscription expires</li>
                  <li>• Free features remain available after cancellation</li>
                  <li>• Reactivation is possible at any time</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Intellectual Property Rights</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Rights</h3>
                <p className="text-gray-700 mb-3">
                  Echo and all related content, features, and functionality are owned by us and protected by copyright, trademark, and other intellectual property laws. This includes:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• The Echo 3D fox character and all related designs</li>
                  <li>• App interface, graphics, and visual elements</li>
                  <li>• Software code, algorithms, and technical implementations</li>
                  <li>• Trademarks, logos, and brand elements</li>
                  <li>• Content, text, and educational materials</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Rights</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Limited license to use Echo for personal, non-commercial purposes</li>
                  <li>• Right to access and use features according to your subscription level</li>
                  <li>• Ownership of your personal data and user-generated content</li>
                  <li>• Right to export your data upon account deletion</li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Restrictions</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• No copying, modifying, or distributing our content</li>
                  <li>• No reverse engineering or attempting to extract source code</li>
                  <li>• No creating derivative works based on Echo</li>
                  <li>• No commercial use without explicit written permission</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Privacy and Data */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Privacy and Data Handling</h2>
            <div className="bg-blue-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">
                Your privacy is important to us. Our collection, use, and protection of your personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.
              </p>
              <p className="text-gray-700 mb-4">
                By using Echo, you consent to the collection and use of your information as described in our Privacy Policy. Key points include:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• We collect only necessary information to provide our services</li>
                <li>• Your data is encrypted and securely stored</li>
                <li>• We never sell your personal information to third parties</li>
                <li>• You have control over your data and can delete your account anytime</li>
                <li>• Global letters are completely anonymous and cannot be traced to you</li>
              </ul>
            </div>
          </section>

          {/* Disclaimers */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <AlertTriangle className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900 m-0">Disclaimers and Limitations</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">Medical Disclaimer</h3>
                <p className="text-yellow-700 mb-3">
                  <strong>IMPORTANT:</strong> Echo is not a medical device or healthcare service. It is designed for wellness and self-care support only.
                </p>
                <ul className="space-y-2 text-yellow-700">
                  <li>• Echo does not provide medical advice, diagnosis, or treatment</li>
                  <li>• Always consult healthcare professionals for medical concerns</li>
                  <li>• Do not use Echo as a substitute for professional medical care</li>
                  <li>• If you're experiencing a medical emergency, contact emergency services immediately</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Availability</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Echo is provided "as is" without warranties of any kind</li>
                  <li>• We do not guarantee uninterrupted or error-free service</li>
                  <li>• Features may be modified, suspended, or discontinued at any time</li>
                  <li>• We are not liable for service interruptions or data loss</li>
                  <li>• Third-party services (app stores, cloud providers) may affect availability</li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Limitation of Liability</h3>
                <p className="text-gray-700 mb-3">
                  To the maximum extent permitted by law, Echo and its affiliates shall not be liable for:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Indirect, incidental, special, or consequential damages</li>
                  <li>• Loss of profits, data, or business opportunities</li>
                  <li>• Damages resulting from use or inability to use the service</li>
                  <li>• Actions or content of other users</li>
                  <li>• Third-party services or integrations</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Termination */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Account Termination</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Right to Terminate</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Delete your account anytime through app settings</li>
                  <li>• Cancel subscriptions through your app store</li>
                  <li>• Export your data before deletion</li>
                  <li>• Termination is effective immediately</li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Right to Terminate</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Violation of these Terms</li>
                  <li>• Inappropriate or harmful behavior</li>
                  <li>• Suspected fraudulent activity</li>
                  <li>• Extended period of inactivity</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Effects of Termination</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Immediate loss of access to your account and data</li>
                <li>• Cancellation of active subscriptions (subject to app store policies)</li>
                <li>• Deletion of your personal data within 30 days</li>
                <li>• Survival of certain provisions (intellectual property, disclaimers)</li>
              </ul>
            </div>
          </section>

          {/* Governing Law */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Governing Law and Disputes</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Applicable Law</h3>
                <p className="text-gray-700 mb-3">
                  These Terms are governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to conflict of law principles.
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Dispute Resolution</h3>
                <p className="text-gray-700 mb-3">
                  We encourage resolving disputes through direct communication. If formal resolution is needed:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• First, contact our support team at support@echoselfcare.app</li>
                  <li>• We will attempt to resolve disputes within 30 days</li>
                  <li>• Unresolved disputes may be subject to binding arbitration</li>
                  <li>• Class action lawsuits are waived where legally permissible</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Changes to Terms */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Changes to These Terms</h2>
            <div className="bg-purple-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">
                We may update these Terms from time to time to reflect changes in our service, legal requirements, or business practices. When we make changes:
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li>• We will notify you through the app or email</li>
                <li>• Material changes will be announced at least 30 days in advance</li>
                <li>• The "Last updated" date will be revised</li>
                <li>• Continued use constitutes acceptance of the new terms</li>
              </ul>
              <p className="text-gray-700">
                If you don't agree to the updated Terms, you may terminate your account before the changes take effect.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <p className="text-gray-700 mb-6">
                If you have questions about these Terms of Service or need support, please contact us:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">General Support</h3>
                  <p className="text-gray-700">
                    Email: support@echoselfcare.app<br />
                    Response time: Within 24 hours
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Legal Inquiries</h3>
                  <p className="text-gray-700">
                    Email: legal@echoselfcare.app<br />
                    For terms and compliance matters
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Thank you for choosing Echo Self-Care Pet. We're committed to providing you with a safe, supportive, and transformative wellness experience.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;