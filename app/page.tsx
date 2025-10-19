import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShoppingCart, Plus } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const signatureMeals = [
    {
      id: 1,
      name: "Jollof Rice",
      price: 2500,
      rating: 4.5,
      image: "/jollof-rice-in-package.jpg",
      category: "Rice",
    },
    {
      id: 2,
      name: "Fried Rice",
      price: 2800,
      rating: 4.8,
      image: "/fried-rice-in-package.jpg",
      category: "Rice",
    },
    {
      id: 3,
      name: "Chicken Soup",
      price: 3200,
      rating: 4.7,
      image: "/chicken-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 4,
      name: "Vegetable Soup",
      price: 2900,
      rating: 4.6,
      image: "/vegetable-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 5,
      name: "Egusi Soup",
      price: 3500,
      rating: 4.9,
      image: "/egusi-soup-in-package.jpg",
      category: "Soup",
    },
    {
      id: 6,
      name: "Ofada Rice",
      price: 3000,
      rating: 4.7,
      image: "/ofada-rice-in-package.jpg",
      category: "Rice",
    },
  ]

  const howItWorksSteps = [
    {
      number: 1,
      title: "Choose Your Meal",
      description: "Browse our menu and select from a wide variety of delicious meals prepared with fresh ingredients.",
      icon: "/choose-meal-icon.jpg",
    },
    {
      number: 2,
      title: "Place Your Order",
      description: "Add your favorite meals to cart and complete your order with our secure checkout process.",
      icon: "/place-order-icon.jpg",
    },
    {
      number: 3,
      title: "Fast Delivery",
      description: "Sit back and relax while we deliver your hot, fresh meal right to your doorstep.",
      icon: "/fast-delivery-icon.jpg",
    },
  ]

  const whyChooseFeatures = [
    {
      icon: "/fresh-ingredients-icon.jpg",
      title: "Fresh Ingredients",
      description: "We use only the freshest, locally-sourced ingredients",
    },
    {
      icon: "/expert-chefs-icon.jpg",
      title: "Expert Chefs",
      description: "Our experienced chefs prepare every meal with passion",
    },
    {
      icon: "/fast-delivery-badge.jpg",
      title: "Fast Delivery",
      description: "Get your meals delivered hot and fresh within 30 minutes",
    },
    {
      icon: "/affordable-prices-icon.jpg",
      title: "Affordable Prices",
      description: "Premium quality at prices that won't break the bank",
    },
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "/customer-sarah.jpg",
      rating: 5,
      comment:
        "The food quality is exceptional! I've been ordering from Masix Foods for months now and they never disappoint. The jollof rice is absolutely delicious!",
    },
    {
      id: 2,
      name: "Michael Obi",
      image: "/customer-michael.jpg",
      rating: 5,
      comment:
        "Fast delivery and amazing taste. The packaging is also very professional. Highly recommend their egusi soup - it tastes just like homemade!",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-balance">
                Premium Taste
                <br />
                Maximum Satisfaction
              </h1>
              <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
                Experience the finest quality meals delivered fresh to your doorstep. Every dish crafted with care and
                passion.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Order Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  View Menu
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
                <Image src="/delicious-african-food-platter.jpg" alt="Delicious food" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Food Mix Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Discover Our <span className="text-accent">Signature</span> Food Mix
              </h2>
              <p className="text-muted-foreground">Handpicked meals for your delight</p>
            </div>
            <Button variant="link" className="text-accent">
              View All →
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatureMeals.map((meal) => (
              <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-secondary">
                  <Image src={meal.image || "/placeholder.svg"} alt={meal.name} fill className="object-cover" />
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{meal.name}</h3>
                      <p className="text-sm text-muted-foreground">{meal.category}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{meal.rating}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Price</p>
                      <p className="text-xl font-bold text-accent">₦{meal.price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-9 w-9 p-0 bg-transparent">
                        <Plus className="w-4 h-4" />
                      </Button>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-white">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-burgundy text-burgundy-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Work</h2>
            <p className="text-burgundy-foreground/80 max-w-2xl mx-auto">
              Getting your favorite meals is easy with our simple three-step process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-secondary overflow-hidden">
                    <Image
                      src={step.icon || "/placeholder.svg"}
                      alt={step.title}
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-burgundy-foreground/80 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Masix Food Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-accent">Masix Food</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing you with the best dining experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full h-[400px] rounded-full overflow-hidden">
                <Image
                  src="/delicious-food-plate-circular.jpg"
                  alt="Delicious food plate"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {whyChooseFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="w-16 h-16 mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={feature.icon || "/placeholder.svg"}
                        alt={feature.title}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our <span className="text-accent">Customers</span> Say About Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <div className="flex gap-1 mt-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{testimonial.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
            >
              Read More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                <span className="text-accent">Premium</span> Customers, Maximum{" "}
                <span className="text-accent">Satisfaction</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Join thousands of satisfied customers who trust Masix Foods for their daily meals. Experience the
                difference of premium quality food delivered with care.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Order Now
              </Button>
            </div>

            <div className="relative">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src="/premium-food-presentation.jpg"
                  alt="Premium food presentation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
