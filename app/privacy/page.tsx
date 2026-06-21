"use client"

import { motion } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-12 md:py-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h1 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Privacy Policy</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Last updated: January 2026</p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto max-w-4xl"
        >
          <Card>
            <CardContent className="prose prose-slate max-w-none p-8 md:p-12">
              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">1. Introduction</h2>
                <p className="text-muted-foreground">
                  At Masix Foods, we are committed to protecting your privacy and ensuring the security of your personal
                  information. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                  information when you shop for our instant soup mixes on our website.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">2. Information We Collect</h2>
                <p className="mb-3 text-muted-foreground">
                  We collect several types of information to provide and improve our services:
                </p>

                <h3 className="mb-2 mt-4 font-sans text-xl font-medium text-foreground">Personal Information</h3>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Delivery address</li>
                  <li>Payment information (processed securely by third-party payment processors)</li>
                  <li>Account credentials (username and password)</li>
                </ul>

                <h3 className="mb-2 mt-4 font-sans text-xl font-medium text-foreground">Order Information</h3>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Order history and preferences</li>
                  <li>Delivery instructions and special requests</li>
                  <li>Reviews and ratings</li>
                </ul>

                <h3 className="mb-2 mt-4 font-sans text-xl font-medium text-foreground">Technical Information</h3>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>IP address and browser type</li>
                  <li>Device information</li>
                  <li>Cookies and usage data</li>
                  <li>Location data (with your permission)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">3. How We Use Your Information</h2>
                <p className="mb-3 text-muted-foreground">
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Processing and fulfilling your orders</li>
                  <li>Communicating with you about your orders and our services</li>
                  <li>Improving our website, products, and services</li>
                  <li>Personalizing your experience and providing recommendations</li>
                  <li>Processing payments and preventing fraud</li>
                  <li>Sending promotional materials (with your consent)</li>
                  <li>Complying with legal obligations</li>
                  <li>Analyzing usage patterns and trends</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">
                  4. Information Sharing and Disclosure
                </h2>
                <p className="mb-3 text-muted-foreground">
                  We do not sell your personal information. We may share your information with:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>
                    <strong>Service Providers:</strong> Third-party companies that help us operate our business (payment
                    processors, delivery partners, hosting providers)
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law or to protect our rights and safety
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets
                  </li>
                  <li>
                    <strong>With Your Consent:</strong> When you explicitly authorize us to share your information
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">5. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organizational security measures to protect your personal
                  information against unauthorized access, alteration, disclosure, or destruction. These measures
                  include encryption, secure servers, and regular security assessments. However, no method of
                  transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">
                  6. Cookies and Tracking Technologies
                </h2>
                <p className="mb-3 text-muted-foreground">
                  We use cookies and similar tracking technologies to enhance your experience on our website. Cookies
                  help us:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Remember your preferences and settings</li>
                  <li>Understand how you use our website</li>
                  <li>Improve our services and user experience</li>
                  <li>Provide personalized content and recommendations</li>
                </ul>
                <p className="mt-3 text-muted-foreground">
                  You can control cookies through your browser settings, but disabling cookies may affect your ability
                  to use certain features of our website.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">7. Your Rights and Choices</h2>
                <p className="mb-3 text-muted-foreground">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>
                    <strong>Access:</strong> Request a copy of the personal information we hold about you
                  </li>
                  <li>
                    <strong>Correction:</strong> Request correction of inaccurate or incomplete information
                  </li>
                  <li>
                    <strong>Deletion:</strong> Request deletion of your personal information (subject to legal
                    obligations)
                  </li>
                  <li>
                    <strong>Opt-out:</strong> Unsubscribe from marketing communications at any time
                  </li>
                  <li>
                    <strong>Data Portability:</strong> Request a copy of your data in a structured format
                  </li>
                </ul>
                <p className="mt-3 text-muted-foreground">
                  To exercise these rights, please contact us at hello@masixfoods.com.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">8. Children's Privacy</h2>
                <p className="text-muted-foreground">
                  Our services are not intended for children under 18 years of age. We do not knowingly collect personal
                  information from children. If you believe we have collected information from a child, please contact
                  us immediately so we can delete it.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">9. Third-Party Links</h2>
                <p className="text-muted-foreground">
                  Our website may contain links to third-party websites. We are not responsible for the privacy
                  practices of these external sites. We encourage you to review the privacy policies of any third-party
                  sites you visit.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">10. Data Retention</h2>
                <p className="text-muted-foreground">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this
                  Privacy Policy, unless a longer retention period is required by law. When we no longer need your
                  information, we will securely delete or anonymize it.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">
                  11. Changes to This Privacy Policy
                </h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal
                  requirements. We will notify you of any material changes by posting the updated policy on our website
                  and updating the "Last updated" date. Your continued use of our services after changes are posted
                  constitutes acceptance of the updated policy.
                </p>
              </section>

              <section>
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">12. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices,
                  please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: hello@masixfoods.com</p>
                  <p>Phone:  +234 916 100 1777 or +234 911 888 0021</p>
                  <p>Address: Road 25, House Q107B, Victoria Garden City, Lekki, Lagos, Nigeria</p>
                </div>
              </section>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
