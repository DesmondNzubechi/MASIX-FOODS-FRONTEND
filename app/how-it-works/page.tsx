import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: "Shop Your Favorite Mix",
      description:
        "Browse our collection of premium instant Nigerian soup mixes—Egusi, Bitter Leaf, and Banga. Each pack is crafted with natural ingredients and no added preservatives, delivering authentic West African flavor you can trust.",
      icon: "/work1.png",
    },
    {
      number: 2,
      title: "Add Palm Oil, Water & Protein",
      description:
        "Once your order arrives, preparing your soup is simple. Add palm oil, water, and your preferred protein—fish, meat, or seafood—to the mix. Stir and simmer for a deeply satisfying, homemade-style soup in minutes.",
      icon: "/work2.png",
    },
    {
      number: 3,
      title: "Serve & Savor",
      description:
        "Pair your finished soup with fufu, pounded yam, rice, or your favorite side. Share the experience with family and friends—whether you're reconnecting with home or exploring African cuisine for the first time.",
      icon: "/work3.png",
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
              How <span className="text-accent">MASIX</span> Works
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From shopping our soup mixes to serving a rich, traditional Nigerian meal at home—here's how easy it is to
              bring authentic West African flavor to your kitchen.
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Taste the Difference?</h2>
            <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
              Three iconic soups. One unforgettable experience. Shop our premium instant soup mixes and enjoy authentic
              Nigerian flavor in minutes.
            </p>
            <Link href="/menu">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Shop Soup Mixes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
