"use client"

import { motion } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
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
          <h1 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Terms and Conditions</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Last updated: January 2025</p>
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
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using Masix Foods' website and services, you accept and agree to be bound by the
                  terms and provisions of this agreement. If you do not agree to these terms, please do not use our
                  services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">2. Use of Service</h2>
                <p className="mb-3 text-muted-foreground">
                  Masix Foods provides an online platform for purchasing premium instant Nigerian soup mixes. You agree to
                  use our services only for lawful purposes and in accordance with these terms.
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>You must be at least 18 years old to place an order</li>
                  <li>You are responsible for maintaining the confidentiality of your account</li>
                  <li>You agree to provide accurate and complete information when placing orders</li>
                  <li>You will not use our service for any fraudulent or illegal activities</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">3. Orders and Payment</h2>
                <p className="mb-3 text-muted-foreground">When you place an order through our platform:</p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>All orders are subject to acceptance and availability</li>
                  <li>
                    Prices are subject to change without notice, but changes will not affect orders already placed
                  </li>
                  <li>Payment must be made in full at the time of ordering</li>
                  <li>We reserve the right to refuse or cancel any order for any reason</li>
                  <li>Minimum order amounts may apply depending on your location</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">4. Shipping & Delivery</h2>
                <p className="mb-3 text-muted-foreground">Our product shipping service is subject to the following terms:</p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Delivery times are estimates and not guaranteed</li>
                  <li>Shipping fees vary based on location and order value</li>
                  <li>You must be available to receive your order at the specified delivery address</li>
                  <li>We are not responsible for delays caused by circumstances beyond our control</li>
                  <li>Risk of loss passes to you upon delivery of packaged products</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">5. Cancellations and Refunds</h2>
                <p className="mb-3 text-muted-foreground">Our cancellation and refund policy:</p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Orders can be cancelled before shipment for a full refund</li>
                  <li>Once shipped, cancellations may not be possible and returns are assessed case by case</li>
                  <li>Refunds for quality issues will be assessed on a case-by-case basis</li>
                  <li>Refunds will be processed within 5-7 business days</li>
                  <li>Contact customer service immediately if you need to cancel or request a refund</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">6. Product Safety and Allergies</h2>
                <p className="text-muted-foreground">
                  While we take product safety seriously and craft all soup mixes with care, we cannot guarantee that our
                  products are free from allergens. Each product page lists main ingredients. If you have food allergies
                  or dietary restrictions, please review ingredient information carefully before purchasing. We are not
                  liable for allergic reactions resulting from product use.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">7. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content on the Masix Foods website, including text, graphics, logos, images, and software, is the
                  property of Masix Foods and is protected by copyright and trademark laws. You may not reproduce,
                  distribute, or create derivative works without our express written permission.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">8. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Masix Foods shall not be liable for any indirect, incidental, special, consequential, or punitive
                  damages resulting from your use of our services. Our total liability shall not exceed the amount paid
                  for the order in question.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">9. Privacy</h2>
                <p className="text-muted-foreground">
                  Your use of our services is also governed by our Privacy Policy. Please review our Privacy Policy to
                  understand how we collect, use, and protect your personal information.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">10. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                  posting to the website. Your continued use of our services after changes are posted constitutes
                  acceptance of the modified terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">11. Governing Law</h2>
                <p className="text-muted-foreground">
                  These terms shall be governed by and construed in accordance with the laws of Nigeria. Any disputes
                  arising from these terms or your use of our services shall be subject to the exclusive jurisdiction of
                  the courts of Nigeria.
                </p>
              </section>

              <section>
                <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">12. Contact Information</h2>
                <p className="text-muted-foreground">
                  If you have any questions about these Terms and Conditions, please contact us at:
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
