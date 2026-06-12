"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Award, Heart, Users, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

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
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About MASIX Foods</h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 text-pretty">
                Bringing bold, authentic West African flavor to kitchens everywhere—with premium instant soup mixes
                crafted for convenience, heritage, and taste.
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
                      MASIX Foods was born from a simple passion: to share the rich, vibrant flavors of authentic
                      Nigerian and West African cuisine with food lovers everywhere. What started as a family commitment
                      to preserving traditional recipes has grown into a premium food brand trusted by thousands.
                    </p>
                    <p>
                      Our founder, inspired by generations of family recipes and the warmth of communal meals, set out to
                      make iconic Nigerian soups accessible to everyone—without sacrificing authenticity. MASIX Instant
                      Soup Mixes let you enjoy Egusi, Bitter Leaf, and Banga the way they were meant to taste, prepared
                      conveniently in your own kitchen.
                    </p>
                    <p>
                      Today, we're proud to help customers reconnect with home, celebrate their heritage, and discover
                      African cuisine for the first time—one unforgettable pack at a time.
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
                  <Image src="/about-story-image.jpg" alt="MASIX Foods story" fill className="object-cover" />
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
                Premium flavor, cultural connection, and everyday convenience—in every pack we produce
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
                    <h3 className="text-xl font-bold mb-3 text-primary">Premium Quality</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      We source natural ingredients and craft each soup mix with care, delivering authentic taste in
                      every pack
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
                    <h3 className="text-xl font-bold mb-3 text-primary">Cultural Heritage</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Honoring Nigerian culinary traditions and bringing people together through food that tells a story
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
                      From the nutty richness of Egusi to the bold depth of Bitter Leaf and savory Banga—true Nigerian
                      flavors, made simple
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
                    <h3 className="text-xl font-bold mb-3 text-primary">Convenience</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      No preservatives, no lengthy prep—just add palm oil, water, and protein for a satisfying homemade
                      soup in minutes
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Our Products & Achievements Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Our Products & Impact</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Trusted by home cooks who value authentic flavor, natural ingredients, and effortless preparation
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
                { number: "3", label: "Iconic Soup Mixes" },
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
                    alt={`MASIX soup mix gallery ${index + 1}`}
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
                Ready to Bring Authentic Flavors Home?
              </h2>
              <p className="text-lg mb-8 text-primary-foreground/90 text-pretty">
                Shop our premium instant soup mixes and taste the difference that quality, heritage, and convenience make
              </p>
              <Link href="/menu">
                <motion.button
                  className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Shop Soup Mixes
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
