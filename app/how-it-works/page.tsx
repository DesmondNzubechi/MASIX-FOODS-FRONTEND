import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: "Choose Your Meal",
      description:
        "Browse through our extensive menu of delicious meals. From traditional favorites to modern fusion dishes, we have something for everyone. Select your preferred meal and customize it to your taste.",
      icon: "/how-it-works-choose-meal.jpg",
    },
    {
      number: 2,
      title: "Wait for 30 Minutes",
      description:
        "Once you place your order, our expert chefs get to work immediately. Your meal is prepared fresh with the finest ingredients. We ensure quality and taste in every dish we serve.",
      icon: "/how-it-works-wait-30-min.jpg",
    },
    {
      number: 3,
      title: "Enjoy & Share",
      description:
        "Your hot, fresh meal arrives at your doorstep ready to enjoy. Share the experience with family and friends. Every bite is crafted to bring satisfaction and joy to your dining experience.",
      icon: "/how-it-works-enjoy-share.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              How Masix <span className="text-accent">Foods</span> Works
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Getting your favorite meals delivered is simple and convenient. Follow these three easy steps to enjoy
              premium quality food at your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
              >
                {/* Icon/Image */}
                <div className="flex-1">
                  <div className="relative">
                    <div className="w-80 h-80 mx-auto rounded-full bg-secondary border-8 border-accent/20 overflow-hidden">
                      <Image src={step.icon || "/placeholder.svg"} alt={step.title} fill className="object-cover" />
                    </div>
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                      {step.number}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
              Join thousands of satisfied customers who enjoy premium quality meals delivered fresh to their doorstep
              every day.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              Order Your First Meal
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
