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
    category: "Orders & Delivery",
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "You can place an order through our website by browsing our menu, adding items to your cart, and proceeding to checkout. You can order as a guest or create an account for faster checkout.",
      },
      {
        question: "What are your delivery hours?",
        answer:
          "We deliver from 11:00 AM to 10:00 PM, seven days a week. Orders placed outside these hours will be scheduled for the next available delivery window.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Standard delivery takes 30-45 minutes from the time your order is confirmed. During peak hours, delivery may take up to 60 minutes. You will receive real-time updates on your order status.",
      },
      {
        question: "Do you offer same-day delivery?",
        answer:
          "Yes, all orders placed during our operating hours are delivered the same day. We also offer scheduled delivery for future dates if you want to plan ahead.",
      },
      {
        question: "What is your minimum order amount?",
        answer:
          "Our minimum order amount is ₦2,500. This helps us maintain quality service and reasonable delivery fees for all customers.",
      },
    ],
  },
  {
    category: "Menu & Food",
    questions: [
      {
        question: "Are your meals freshly prepared?",
        answer:
          "Yes, all our meals are freshly prepared daily using high-quality ingredients. We do not use pre-packaged or frozen meals. Each dish is cooked to order to ensure maximum freshness and flavor.",
      },
      {
        question: "Do you offer vegetarian options?",
        answer:
          "We have a dedicated vegetarian section in our menu with a variety of delicious plant-based meals including vegetable fried rice, mixed vegetable soup, and more.",
      },
      {
        question: "Can I customize my order?",
        answer:
          "Yes, you can customize your order by selecting portion sizes, adding extra proteins or vegetables, and including special instructions during checkout. We do our best to accommodate all reasonable requests.",
      },
      {
        question: "Do you cater to dietary restrictions?",
        answer:
          "We offer options for various dietary needs including vegetarian meals. If you have specific allergies or dietary restrictions, please mention them in the special instructions when ordering, and we will do our best to accommodate.",
      },
      {
        question: "How do I know the ingredients in each meal?",
        answer:
          "Each menu item includes a detailed description with main ingredients listed. If you have specific questions about ingredients or allergens, please contact our customer service team.",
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
        question: "Are there any delivery fees?",
        answer:
          "Delivery fees vary based on your location and typically range from ₦500 to ₦1,500. The exact fee will be calculated and displayed at checkout before you confirm your order.",
      },
      {
        question: "Do you offer discounts or promotions?",
        answer:
          "Yes! We regularly offer promotions, discounts for first-time customers, and loyalty rewards. Subscribe to our newsletter or follow us on social media to stay updated on current offers.",
      },
      {
        question: "Can I get a refund if I cancel my order?",
        answer:
          "Orders can be cancelled within 5 minutes of placement for a full refund. After preparation has begun, cancellations may incur a partial charge. Contact customer service immediately if you need to cancel.",
      },
    ],
  },
  {
    category: "Account & Support",
    questions: [
      {
        question: "Do I need an account to order?",
        answer:
          "No, you can order as a guest. However, creating an account allows you to save your delivery addresses, track order history, earn loyalty points, and enjoy faster checkout.",
      },
      {
        question: "How do I track my order?",
        answer:
          "Once your order is confirmed, you will receive a tracking link via email or SMS. You can also track your order in real-time through your account dashboard if you are logged in.",
      },
      {
        question: "What if there is an issue with my order?",
        answer:
          "If you experience any issues with your order, please contact our customer service team immediately at support@masixfoods.com or call us at +234 XXX XXX XXXX. We are committed to resolving all issues promptly.",
      },
      {
        question: "How do I contact customer support?",
        answer:
          "You can reach our customer support team via email at support@masixfoods.com, phone at +234 XXX XXX XXXX, or through the contact form on our website. We respond to all inquiries within 24 hours.",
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
            Find answers to common questions about our services, menu, delivery, and more.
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
