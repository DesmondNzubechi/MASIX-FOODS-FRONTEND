"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
 
const faqCategories = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "You can shop our instant soup mixes through our website by browsing products, adding items to your cart, and proceeding to checkout. You can order as a guest or create an account for faster checkout and order tracking.",
      },
      {
        question: "What are your shipping hours?",
        answer:
          "Orders are processed Monday through Saturday. Orders placed outside business hours will be processed on the next business day. You will receive email updates when your order is confirmed and shipped.",
      },
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping within Lagos typically takes 2–5 business days. Delivery times for other locations may vary based on your area. Estimated delivery windows are shown at checkout before you confirm your order.",
      },
      {
        question: "Do you offer same-day delivery?",
        answer:
          "Same-day delivery may be available for select locations within Lagos, subject to order time and stock availability. Check the delivery estimate shown at checkout for your specific address.",
      },
      {
        question: "What is your minimum order amount?",
        answer:
          "Our minimum order amount is ₦6,500. This helps us maintain reliable shipping and quality service for all customers.",
      },
    ],
  },
  {
    category: "Products & Preparation",
    questions: [
      {
        question: "What products does MASIX offer?",
        answer:
          "MASIX produces and sells premium instant Nigerian soup mixes. We currently offer Egusi Instant Soup Mix, Bitter Leaf Instant Soup Mix, and Banga Instant Soup Mix—each crafted with natural ingredients and no added preservatives.",
      },
      {
        question: "How do I prepare MASIX soup mixes at home?",
        answer:
          "Preparation is simple: add palm oil, water, and your preferred protein (fish, meat, or seafood) to the mix. Stir and simmer for a few minutes until you achieve a rich, homemade-style soup. Pair with fufu, pounded yam, rice, or your favorite side.",
      },
      {
        question: "Are MASIX products made with natural ingredients?",
        answer:
          "Yes. All MASIX Instant Soup Mixes are crafted with natural ingredients and contain no added preservatives. Each variety delivers a unique, authentic taste—from the nutty richness of Egusi to the bold depth of Bitter Leaf and the savory palm fruit goodness of Banga.",
      },
      {
        question: "Do you cater to dietary restrictions?",
        answer:
          "Our soup mixes are designed for home preparation, so you control the protein and additions you use. If you have specific allergies or dietary restrictions, please review the ingredient list on each product page and contact us with any questions before ordering.",
      },
      {
        question: "How do I know the ingredients in each product?",
        answer:
          "Each product page includes a detailed description with main ingredients listed. If you have specific questions about ingredients or allergens, please contact our customer service team at hello@masixfoods.com.",
      },
    ],
  },
  {
    category: "Payment & Pricing",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major payment methods including credit/debit cards, bank transfers, and mobile payment platforms like Paystack and Flutterwave. Payment is processed securely through our encrypted checkout system.",
      },
      {
        question: "Are there any shipping fees?",
        answer:
          "Shipping fees vary based on your location. The exact fee will be calculated and displayed at checkout before you confirm your order.",
      },
      {
        question: "Do you offer discounts or promotions?",
        answer:
          "Yes! We regularly offer promotions, discounts for first-time customers, and loyalty rewards. Subscribe to our newsletter or follow us on social media to stay updated on current offers.",
      },
      {
        question: "Can I get a refund if I cancel my order?",
        answer:
          "Orders can be cancelled before they are shipped for a full refund. Once an order has been dispatched, cancellations may not be possible. Contact customer service immediately if you need to cancel or request a refund.",
      },
    ],
  },
  {
    category: "Account & Support",
    questions: [
      {
        question: "Do I need an account to order?",
        answer:
          "No, you can order as a guest. However, creating an account allows you to save your delivery addresses, track order history, manage favorites, and enjoy faster checkout.",
      },
      {
        question: "How do I track my order?",
        answer:
          "Once your order is confirmed, you will receive updates via email or SMS. You can also track your order status through your account dashboard if you are logged in.",
      },
      {
        question: "What if there is an issue with my order?",
        answer:
          "If you experience any issues with your order, please contact our customer service team immediately at hello@masixfoods.com or call us at +234 916 100 1777 or +234 911 888 0021. We are committed to resolving all issues promptly.",
      },
      {
        question: "How do I contact customer support?",
        answer:
          "You can reach our customer support team via email at hello@masixfoods.com, phone at +234 916 100 1777, +234 911 888 0021, or through the contact form on our website. We respond to all inquiries within 24 hours.",
      },
    ],
  },
]

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFAQs = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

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
          <h1 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Frequently Asked Questions</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Find answers to common questions about our soup mixes, ordering, shipping, and preparation.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-12 max-w-2xl"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* FAQ Categories */}
        <div className="mx-auto max-w-4xl space-y-8">
          {filteredFAQs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + categoryIndex * 0.1 }}
            >
              <h2 className="mb-4 font-sans text-2xl font-semibold text-primary">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.category}-${index}`}
                    className="rounded-lg border bg-card px-6"
                  >
                    <AccordionTrigger className="text-left font-medium hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}

          {filteredFAQs.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
              <p className="text-lg text-muted-foreground">
                No results found for "{searchQuery}". Try a different search term.
              </p>
            </motion.div>
          )}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mx-auto mt-16 max-w-2xl rounded-2xl bg-primary p-8 text-center text-primary-foreground"
        >
          <h3 className="mb-3 font-sans text-2xl font-semibold">Still have questions?</h3>
          <p className="mb-6 text-primary-foreground/90">
            Can't find the answer you're looking for? Our customer support team is here to help.
          </p>
          <a
            href="/contact"
            className="inline-block rounded-lg bg-accent px-6 py-3 font-medium text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Contact Support
          </a>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
