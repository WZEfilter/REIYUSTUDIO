import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <div className="bg-[#0D3B3B] text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <Link to={createPageUrl('Home')}>
            <Button variant="ghost" className="text-white hover:text-[#E8E3D8] mb-4 -ml-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-white/70 mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              At Reiyu Studio, we are committed to protecting your privacy. This Privacy Policy explains how <strong>Reiyu Studio Pte Ltd.</strong> collects, uses, stores, and protects your personal information when you use our website and services.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">1. Information We Collect</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>We collect the following types of personal information:</p>
              
              <div>
                <h3 className="font-semibold text-[#0D3B3B] mb-2">Information You Provide Directly:</h3>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li><strong>Name:</strong> When you contact us or inquire about our services</li>
                  <li><strong>Phone Number:</strong> Collected when you message us via WhatsApp or other communication channels</li>
                  <li><strong>Communication Content:</strong> The content of your messages, inquiries, and interactions with us</li>
                  <li><strong>Payment Information:</strong> Processed securely through Stripe (we do not directly store credit card details)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-[#0D3B3B] mb-2">Information Collected Automatically:</h3>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li><strong>Website Analytics:</strong> We use cookies and tracking technologies (including Meta Pixel) to understand how visitors interact with our website</li>
                  <li><strong>Device Information:</strong> Browser type, IP address, device type, and operating system</li>
                  <li><strong>Usage Data:</strong> Pages visited, time spent on pages, and navigation patterns</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">2. How We Use Your Information</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed mb-3">
              We use your personal information for the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#0D3B3B]/70 ml-4">
              <li><strong>Service Delivery:</strong> To provide, maintain, and deliver our website design and development services</li>
              <li><strong>Payment Processing:</strong> To process payments and maintain records for billing purposes</li>
              <li><strong>Customer Support:</strong> To respond to your inquiries, provide support, and communicate with you about your projects</li>
              <li><strong>Legal Compliance:</strong> To maintain records for legal or dispute resolution purposes if required</li>
              <li><strong>Service Improvement:</strong> To analyze website usage and improve our services</li>
              <li><strong>Marketing:</strong> To send you promotional materials about our services (you can opt out at any time)</li>
            </ul>
          </section>

          {/* How We Store Your Information */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">3. How We Store Your Information</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                <strong>Communication Storage:</strong> Your messages and interactions with us are primarily stored within WhatsApp's platform. As such, your data is subject to WhatsApp's own data retention and privacy policies in addition to this Privacy Policy.
              </p>
              <p>
                <strong>Data Retention:</strong> We retain your personal information until you request its deletion, or as required by law for record-keeping and dispute resolution purposes.
              </p>
              <p>
                <strong>Security:</strong> We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
              </p>
            </div>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">4. Third-Party Services</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>We use the following third-party services that may collect and process your personal information:</p>
              
              <div>
                <h3 className="font-semibold text-[#0D3B3B] mb-2">Stripe (Payment Processing):</h3>
                <p>
                  All payment transactions are processed by Stripe. We do not store your credit card information. Please review <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#0D3B3B] underline hover:text-[#1a5252]">Stripe's Privacy Policy</a> for details on how they handle your payment data.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#0D3B3B] mb-2">WhatsApp (Communication):</h3>
                <p>
                  Communication with us via WhatsApp is subject to <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#0D3B3B] underline hover:text-[#1a5252]">WhatsApp's Privacy Policy</a>.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#0D3B3B] mb-2">Meta Pixel (Analytics & Advertising):</h3>
                <p>
                  We use Meta Pixel to track website interactions and measure the effectiveness of our advertising campaigns. Please review <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-[#0D3B3B] underline hover:text-[#1a5252]">Meta's Privacy Policy</a> for more information.
                </p>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">5. Cookies and Tracking Technologies</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                Our website uses cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. Cookies are small text files stored on your device.
              </p>
              <p>
                <strong>Types of Cookies We Use:</strong>
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li><strong>Essential Cookies:</strong> Necessary for the website to function properly</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website (e.g., Meta Pixel)</li>
                <li><strong>Marketing Cookies:</strong> Used to track visitors across websites for advertising purposes</li>
              </ul>
              <p>
                You can control cookie settings through your browser preferences. However, disabling cookies may affect your ability to use certain features of our website.
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">6. Your Rights</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li><strong>Access:</strong> You can request a copy of the personal information we hold about you</li>
                <li><strong>Correction:</strong> You can request that we correct any inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> You can request that we delete your personal information (subject to legal retention requirements)</li>
                <li><strong>Opt-Out:</strong> You can opt out of receiving marketing communications from us at any time</li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us at:
              </p>
              <div className="mt-3 space-y-2">
                <p><strong>Email:</strong> wze@viralslides.ai</p>
                <p><strong>Phone/WhatsApp:</strong> +65 8601 0795</p>
              </div>
            </div>
          </section>

          {/* Data Sharing */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">7. Data Sharing and Disclosure</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                We do not sell, rent, or trade your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li><strong>Service Providers:</strong> With third-party service providers who assist us in operating our business (e.g., Stripe for payments, WhatsApp for communication)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity</li>
              </ul>
            </div>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">8. Children's Privacy</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              Our services are not directed to children under the age of 13. If you are a minor, you must have obtained parental or guardian consent before using our services. We do not knowingly collect personal information from children under 13 without parental consent.
            </p>
          </section>

          {/* International Data Transfers */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">9. International Data Transfers</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              Your personal information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. By using our services, you consent to the transfer of your information to Singapore and other countries where we operate.
            </p>
          </section>

          {/* Changes to Privacy Policy */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">10. Changes to This Privacy Policy</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              We may update this Privacy Policy from time to time. When we make changes, we will update the "Last Updated" date at the top of this page. We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">11. Contact Us</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="mt-4 space-y-2 text-[#0D3B3B]/70">
              <p><strong>Company:</strong> Reiyu Studio Pte Ltd.</p>
              <p><strong>Email:</strong> wze@viralslides.ai</p>
              <p><strong>Phone:</strong> +65 8601 0795</p>
              <p><strong>WhatsApp:</strong> +65 8601 0795</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}