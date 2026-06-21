"use client"

import type React from "react"

import { useState } from "react"
import {FaTiktok }from "react-icons/fa6"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Send, Loader2 } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { contactApi } from "@/lib/api/contact"
import { ContactCreate } from "@/lib/types/contact"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactCreate>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    category: "general",
    source: "website",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await contactApi.submitContact(formData)
      
      if (response.status === 'success') {
        toast({
          title: "Message sent successfully!",
          description: "Thank you for your message. We'll get back to you soon.",
        })
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          category: "general",
          source: "website",
        })
      } else {
        throw new Error(response.message || "Failed to send message")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to send message"
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Get in Touch</h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 text-pretty">
                We'd love to hear from you. Whether you have a question about our soup mixes, need help with an order,
                or want to explore partnership opportunities, we're here to help.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form and Details Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl text-primary">Send Us a Message</CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll get back to you as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-4">
                        <div className="space-y-2 w-full">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+234 911 888 0021"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                          />
                        </div>

                        <div className="space-y-2 w-full">
                          <Label htmlFor="category">Category</Label>
                          <Select
                            value={formData.category}
                            onValueChange={(value) => handleSelectChange("category", value)}
                          >
                            <SelectTrigger className="rounded-lg">
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="general">General Inquiry</SelectItem>
                              <SelectItem value="support">Support</SelectItem>
                              <SelectItem value="complaint">Complaint</SelectItem>
                              <SelectItem value="suggestion">Suggestion</SelectItem>
                              <SelectItem value="partnership">Partnership</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="Brief description of your inquiry"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="rounded-lg"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us what's on your mind..."
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="rounded-lg resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl md:text-3xl text-primary">Contact Information</CardTitle>
                    <CardDescription>Reach out to us through any of these channels.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">Address</h3>
                        <p className="text-muted-foreground">
                         Road 25, House Q107B, Victoria Garden City, Lekki,
                          <br />
                          Lagos, Nigeria
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">Phone</h3>
                        <p className="text-muted-foreground">
                          +234 916 100 1777 or +234 911 888 0021
                          <br />
                          Mon-Sat: 9:00 AM - 9:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">Email</h3>
                        <p className="text-muted-foreground">
                          hello@masixfoods.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media Links */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">Follow Us</CardTitle>
                    <CardDescription>Stay connected on social media for updates and special offers.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      <a
                        href="https://www.instagram.com/masixfoods?igsh=YjJtcjFuZXkwMnZw"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                      >
                        <Instagram className="h-6 w-6" />
                        <span className="sr-only">Instagram</span>
                      </a>
                      <a
                        href="https://www.facebook.com/share/18z2jut5h4/?mibextid=wwXIfr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                      >
                        <Facebook className="h-6 w-6" />
                        <span className="sr-only">Facebook</span>
                      </a>
                      <a
                        href="https://www.tiktok.com/@masix_foods?_r=1&_t=ZS-97OCHXmFRzx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                      >
                        <FaTiktok className="h-6 w-6" />
                        <span className="sr-only">Twitter</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Location Map Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Find Us</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                  Visit our office or reach out—we're always happy to connect with customers and partners.
                </p>
              </div>

              <Card className="shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative w-full h-[400px] md:h-[500px] bg-muted">
                    {/* Embedded Google Map */}
                    {/* <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7276583429!2d3.3792057!3d6.4281395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Masix Foods Location"
                      className="rounded-lg"
                    /> */}

                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15857.806516421824!2d3.533942076200771!3d6.46432746787162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf721314171ef%3A0x23e9806babc0cb0c!2sVictoria%20garden%20City%2C%20Lekki%20106104%2C%20Lagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1782024260967!5m2!1sen!2sus" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-accent text-accent-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Shop?</h2>
              <p className="text-lg mb-8 text-accent-foreground/90 text-pretty">
                Browse our premium instant soup mixes and bring authentic Nigerian flavor to your kitchen today.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg" asChild>
                <a href="/menu">Shop Our Products</a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
