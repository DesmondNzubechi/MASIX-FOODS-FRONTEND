"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Award, Heart, Users, Sparkles } from "lucide-react"
import Image from "next/image"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Masix Foods</h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 text-pretty">
                Bringing authentic African flavors to your doorstep with love, quality, and tradition
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Our Story</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Masix Foods was born from a simple passion: to share the rich, vibrant flavors of authentic
                      African cuisine with food lovers everywhere. What started as a small family kitchen in 2018 has
                      grown into a beloved food delivery service that brings traditional recipes to modern tables.
                    </p>
                    <p>
                      Our founder, inspired by generations of family recipes and the warmth of communal dining, set out
                      to create a service that not only delivers delicious meals but also preserves cultural heritage
                      and brings people together through food.
                    </p>
                    <p>
                      Today, we're proud to serve thousands of customers who trust us to deliver quality, authenticity,
                      and taste in every meal we prepare.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative h-[400px] rounded-2xl overflow-hidden"
                >
                  <Image src="/about-story-image.jpg" alt="Our Story" fill className="object-cover" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Values Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Our Mission & Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                We're committed to excellence in every aspect of our service
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeInUp}>
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary">Quality First</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      We source only the finest ingredients and prepare every meal with care and attention to detail
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary">Community</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Building connections through food, bringing people together one meal at a time
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary">Authenticity</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Preserving traditional recipes and cooking methods passed down through generations
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary">Excellence</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Striving for perfection in taste, presentation, and customer service every single day
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                The passionate people behind every delicious meal
              </p>
            </motion.div>

            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                { name: "Adebayo Johnson", role: "Founder & Head Chef", image: "/team-member-1.jpg" },
                { name: "Chioma Okafor", role: "Executive Chef", image: "/team-member-2.jpg" },
                { name: "Kwame Mensah", role: "Operations Manager", image: "/team-member-3.jpg" },
                { name: "Amara Nwosu", role: "Customer Experience Lead", image: "/team-member-4.jpg" },
              ].map((member, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="p-0">
                      <div className="relative h-64 rounded-t-lg overflow-hidden">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-lg font-bold mb-1 text-primary">{member.name}</h3>
                        <p className="text-sm text-accent font-medium">{member.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Dishes & Achievements Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Our Dishes & Achievements</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Celebrating our culinary excellence and customer satisfaction
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                { number: "50K+", label: "Happy Customers" },
                { number: "100+", label: "Signature Dishes" },
                { number: "4.9", label: "Average Rating" },
                { number: "6+", label: "Years of Excellence" },
              ].map((stat, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="border-none shadow-lg text-center">
                    <CardContent className="p-6">
                      <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.number}</div>
                      <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Photo Gallery */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                "/dish-gallery-1.jpg",
                "/dish-gallery-2.jpg",
                "/dish-gallery-3.jpg",
                "/dish-gallery-4.jpg",
                "/dish-gallery-5.jpg",
                "/dish-gallery-6.jpg",
              ].map((image, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Dish ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                Ready to Experience Authentic Flavors?
              </h2>
              <p className="text-lg mb-8 text-primary-foreground/90 text-pretty">
                Join thousands of satisfied customers and taste the difference quality makes
              </p>
              <motion.button
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Order Now
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
