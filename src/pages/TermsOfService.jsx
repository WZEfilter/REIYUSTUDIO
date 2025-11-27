import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';

export default function TermsOfService() {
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
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="text-white/70 mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              Welcome to Reiyu Studio. These Terms of Service ("Terms") govern your use of our website and services. By accessing or using our services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our services.
            </p>
          </section>

          {/* Company Information */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">1. Company Information</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              These services are provided by <strong>Reiyu Studio Pte Ltd.</strong>, a company registered in Singapore.
            </p>
            <div className="mt-4 space-y-2 text-[#0D3B3B]/70">
              <p><strong>Contact Email:</strong> wze@viralslides.ai</p>
              <p><strong>Contact Phone:</strong> +65 8601 0795</p>
            </div>
          </section>

          {/* Services */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">2. Services Provided</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              Reiyu Studio provides professional website design and development services, including but not limited to:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-[#0D3B3B]/70 ml-4">
              <li>Custom website design and development</li>
              <li>Website hosting services (for monthly plan subscribers)</li>
              <li>Website maintenance and support</li>
              <li>Mobile-responsive design</li>
              <li>SEO optimization</li>
            </ul>
          </section>

          {/* Age & Eligibility */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">3. Eligibility</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              By using our services, you represent that you are of legal age to form a binding contract in your jurisdiction. If you are a minor, you must have obtained parental or guardian consent to use our services.
            </p>
          </section>

          {/* Payment Terms */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">4. Payment and Refunds</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                <strong>Payment Processing:</strong> All payments are processed securely through Stripe, a third-party payment processor. By making a payment, you also agree to Stripe's Terms of Service and Privacy Policy.
              </p>
              <p>
                <strong>Pricing:</strong> Our services are offered at the prices listed on our website at the time of purchase. We reserve the right to modify our pricing at any time.
              </p>
              <p>
                <strong>No Refunds:</strong> Due to the nature of our services, all sales are final. We do not offer refunds once work has commenced or a service has been delivered.
              </p>
              <p>
                <strong>Monthly Subscriptions:</strong> For monthly hosting plans, you may cancel your subscription at any time. Cancellation will take effect at the end of your current billing period, and no refunds will be provided for partial months.
              </p>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">5. Intellectual Property and Portfolio Usage</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                <strong>Client Ownership (One-Time Package):</strong> For clients who purchase our one-time website package, you will receive full ownership of the website source code and all design assets upon final payment.
              </p>
              <p>
                <strong>Hosting Plan:</strong> For clients on our monthly hosting plan, Reiyu Studio retains ownership of the website code and design during the subscription period.
              </p>
              <p>
                <strong>Portfolio Rights:</strong> Reiyu Studio Pte Ltd. reserves the right to use website designs and projects created for clients in our portfolio, marketing materials, and promotional content. Client names and identifiable business details will generally be censored or anonymized unless we have obtained explicit written permission from the client to feature their name and details.
              </p>
            </div>
          </section>

          {/* Limitations of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">6. Limitations of Liability</h2>
            <div className="space-y-4 text-[#0D3B3B]/70">
              <p>
                Reiyu Studio Pte Ltd. is not liable for how users utilize the websites or services we provide. You are solely responsible for the content, information, and materials you publish or distribute through your website.
              </p>
              <p>
                To the maximum extent permitted by law, Reiyu Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Your use or inability to use our services</li>
                <li>Any unauthorized access to or use of our servers</li>
                <li>Any interruption or cessation of transmission to or from our services</li>
                <li>Any bugs, viruses, or malware transmitted through our services by any third party</li>
              </ul>
            </div>
          </section>

          {/* Prohibited Conduct */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">7. Prohibited Conduct</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed mb-3">
              When using our services, you agree not to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#0D3B3B]/70 ml-4">
              <li>Use our services for any illegal purposes or activities</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the intellectual property rights of others</li>
              <li>Transmit any harmful or malicious code</li>
              <li>Attempt to gain unauthorized access to our systems or networks</li>
              <li>Engage in any activity that disrupts or interferes with our services</li>
              <li>Use our services to distribute spam or unsolicited communications</li>
            </ul>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">8. Termination</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties, or for any other reason at our sole discretion.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">9. Changes to These Terms</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              We reserve the right to modify or update these Terms at any time. When we make changes, we will update the "Last Updated" date at the top of this page. Your continued use of our services after any changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">10. Governing Law</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of Singapore, without regard to its conflict of law provisions.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-[#0D3B3B] mb-4">11. Contact Us</h2>
            <p className="text-[#0D3B3B]/70 leading-relaxed">
              If you have any questions or concerns about these Terms of Service, please contact us:
            </p>
            <div className="mt-4 space-y-2 text-[#0D3B3B]/70">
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