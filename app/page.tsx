"use client";

import { useState, useEffect } from "react";

import { Header } from "@/components/header";

import { Footer } from "@/components/footer";

import { Button } from "@/components/ui/button";

import { Card, CardContent } from "@/components/ui/card";

import {
  Star,
  Leaf,
  Soup,
  Timer,
  ShieldCheck,
  ShoppingCart,
  Plus,
  Loader2,
  Heart,
  Utensils,
  Droplets,
  Flame,
  Users,
} from "lucide-react";

import Image from "next/image";

import Link from "next/link";

import { menuApi } from "@/lib/api/menu";

import { MenuItem } from "@/lib/types/menu";

import { useCart } from "@/lib/cart-context";

import { useFavorites } from "@/lib/favorites-context";

import { useToast } from "@/hooks/use-toast";

import { NewsletterSubscription } from "@/components/newsletter-subscription";

import how1 from "../public/how1.png";

import how2 from "../public/how2.png";

import how3 from "../public/how3.png";

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);

  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  const { toggleFavorite, isFavorite } = useFavorites();

  const { toast } = useToast();

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        setLoading(true);

        const response = await menuApi.getFeaturedMenuItems();

        if (response.status === "success" && response?.data?.data) {
          const items = Array.isArray(response.data.data)
            ? response.data.data
            : response.data.data.menuItems || [];

          setFeaturedItems(items.slice(0, 6)); // Show only first 6 items
        }
      } catch (error) {
        console.error("Error fetching featured items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedItems();
  }, []);

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item._id,

      name: item.name,

      price: item.price,

      image: item.images[0] || "/placeholder.svg",
    });

    toast({
      title: "Added to cart",

      description: `${item.name} has been added to your cart.`,
    });
  };

  const howItWorksSteps = [
    {
      number: 1,

      title: "Choose Your Soup Mix",

      description:
        "Browse our premium instant soup mixes—Egusi, Bitter Leaf, and Banga—and add your favorites to cart.",

      icon: how1,
    },

    {
      number: 2,

      title: "Add Your Ingredients",

      description:
        "At home, simply add palm oil, water, and your preferred protein to the mix for an authentic Nigerian soup.",

      icon: how2,
    },

    {
      number: 3,

      title: "Enjoy in Minutes",

      description:
        "Stir, simmer, and serve a rich, homemade-style soup that pairs perfectly with fufu, pounded yam, or rice.",

      icon: how3,
    },
  ];

  const whyChooseFeatures = [
    {
      icon: "/dish-gallery-1.jpg",

      title: "Natural Ingredients",

      description:
        "Crafted with premium, natural ingredients for authentic West African taste",
    },

    {
      icon: "/dish-gallery-2.jpg",

      title: "No Preservatives",

      description:
        "Clean, honest recipes with no added preservatives—just pure flavor",
    },

    {
      icon: "/dish-gallery-3.jpg",

      title: "Ready in Minutes",

      description:
        "Enjoy traditional Nigerian soups without hours of prep or complex cooking",
    },

    {
      icon: "/dish-gallery-4.jpg",

      title: "Cultural Heritage",

      description:
        "Reconnect with home or discover African cuisine through iconic, authentic flavors",
    },
  ];

  const testimonials = [
    {
      id: 1,

      name: "Sarah Johnson",

      image: "/Ellipse 19.jpg",

      rating: 5,

      comment:
        "The Egusi mix is incredible—rich, nutty, and tastes just like the soup my grandmother used to make. So convenient for busy weeknights!",
    },

    {
      id: 2,

      name: "Michael Obi",

      image: "/Ellipse 20.jpg",

      rating: 5,

      comment:
        "Premium packaging and amazing taste. I added my own stockfish and palm oil, and the Banga came out perfectly. Highly recommend MASIX!",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

     {/* Hero Section */}
<section className="relative overflow-hidden bg-[#003b20] text-white">
  {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(255,166,30,0.85),transparent_35%)]" /> */}

  <div className="container relative z-10 mx-auto px-4 py-14 md:py-16">
    <div className="grid items-center gap-4 md:grid-cols-[0.85fr_1.15fr]">
      <div>
        <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          Premium <br />
          Taste <br />
          Maximum <br />
          Satisfaction
        </h1>

        <p className="mt-6 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
          Experience the finest quality meals delivered fresh to your doorstep.
          Every dish crafted with care and passion.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/menu">
            <Button className="rounded-md bg-[#d93535] px-8 py-6 font-semibold text-white hover:bg-[#bd2424]">
              Order Now
            </Button>
          </Link>

          <Link href="/menu">
            <Button
              variant="outline"
              className="rounded-md border-white/60 bg-transparent px-8 py-6 font-semibold text-white hover:bg-white hover:text-[#003b20]"
            >
              View Menu
            </Button>
          </Link>
        </div>
      </div>

      <div className="relative  h-[360px] md:h-[520px] lg:h-[590px]">
        <Image
          src="/heroimg.png"
          alt="MASIX premium Nigerian soup mixes"
          fill
          className="scale-125 md:mt-[-100px] object-contain object-center md:scale-135 lg:scale-150"
          priority
        />

        {/* <Flame className="absolute right-10 top-10 text-[#d93535]" size={26} />
        <Utensils className="absolute bottom-14 left-8 text-white/80" size={28} /> */}
      </div>
    </div>
  </div>
      </section>
      
{/* Signature Soup Mixes Section */}
<section className="bg-[#fff8f1] px-4 py-16 md:py-20">
  <div className="container mx-auto max-w-6xl">
    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          Discover Our{" "}
          <span className="text-[#c9252d]">Signature Food Mix</span>
        </h2>

        <p className="mt-2 text-[#555555]">
          Handpicked meals for your delight
        </p>
      </div>

      <Link href="/menu">
        <Button variant="link" className="text-[#c9252d]">
          View All →
        </Button>
      </Link>
    </div>

    {loading ? (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading products...</span>
      </div>
    ) : (
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featuredItems.map((meal) => (
          <Card
            key={meal._id}
            className="overflow-hidden rounded-xl border border-[#eadfd6] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)] transition hover:shadow-xl"
          >
            <Link href={`/menu/${meal._id}`}>
              <div className="group relative h-52 bg-[#f3e9df]">
                <Image
                  src={meal.images[0] || "/placeholder.svg"}
                  alt={meal.name}
                  fill
                  className="object-cover"
                />

                {meal.discount && meal.discount > 0 && (
                  <div className="absolute right-3 top-3 rounded-full bg-[#c9252d] px-3 py-1 text-xs font-bold text-white">
                    -{meal.discount}%
                  </div>
                )}

                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute left-3 top-3 h-9 w-9 rounded-full bg-white/90 opacity-0 transition-all hover:bg-white group-hover:opacity-100"
                  onClick={(e) => {
                    e.preventDefault()

                    const wasFavorite = isFavorite(meal._id)

                    toggleFavorite({
                      _id: meal._id,
                      name: meal.name,
                      price: meal.price,
                      images: meal.images,
                      description: meal.description,
                      category: meal.category,
                      ratings: meal.ratings,
                      numReviews: meal.numReviews,
                    })

                    toast({
                      title: wasFavorite
                        ? "Removed from favorites"
                        : "Added to favorites",
                      description: `${meal.name} has been ${
                        wasFavorite ? "removed from" : "added to"
                      } your favorites.`,
                    })
                  }}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isFavorite(meal._id)
                        ? "fill-[#c9252d] text-[#c9252d]"
                        : ""
                    }`}
                  />
                </Button>
              </div>
            </Link>

            <CardContent className="p-5">
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <Link href={`/menu/${meal._id}`}>
                    <h3 className="text-lg font-extrabold leading-tight text-[#111111] transition hover:text-[#c9252d]">
                      {meal.name}
                    </h3>
                  </Link>

                  <p className="mt-1 text-sm text-[#555555]">
                    {meal.category}
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-md bg-[#fff4d8] px-2 py-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">
                    {meal.ratings.toFixed(1)}
                  </span>
                </div>
              </div>

              <p className="text-xs font-medium text-[#777777]">Price</p>

              <div className="mt-1 flex items-center justify-between gap-4">
                {meal.discount && meal.discount > 0 ? (
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-extrabold text-[#c9252d]">
                      ₦
                      {(
                        meal.price *
                        (1 - meal.discount / 100)
                      ).toLocaleString()}
                    </p>

                    <p className="text-sm text-[#999999] line-through">
                      ₦{meal.price.toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <p className="text-2xl font-extrabold text-[#c9252d]">
                    ₦{meal.price.toLocaleString()}
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-9 w-9 rounded-md border-[#eadfd6] bg-white"
                    onClick={() => handleAddToCart(meal)}
                    disabled={!meal.availability}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>

                  <Button
                    size="sm"
                    className="rounded-md bg-[#c9252d] text-white hover:bg-[#a91e25]"
                    onClick={() => handleAddToCart(meal)}
                    disabled={!meal.availability}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {meal.availability ? "Add" : "Out"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )}
  </div>
</section>

{/* How It Works Section */}
<section className="bg-[#360000] px-4 py-16 text-white md:py-20">
  <div className="container mx-auto max-w-6xl">
    <div className="mb-12 text-center">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
        Direction For Use
      </h2>

      <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-white/85 md:text-base">
        Getting delicious, authentic Nigerian soups has never been easier.
        Follow these three simple steps to enjoy premium quality soup in minutes.
      </p>
    </div>

    <div className="grid gap-10 md:grid-cols-3">
      {[
        {
          number: 1,
          title: "Choose Your Favorite Soup",
          description:
            "Pick from our delicious varieties - Egusi, Bitter Leaf, or Banga. Authentic flavors made for every taste.",
          image: "/direction one.png",
          icon: Utensils,
        },
        {
          number: 2,
          title: "Add Your Protein, Oil & Water",
          description:
            "Add your preferred protein and water. Follow the simple instructions on the pack. No stress, no long cooking. Soup ready in minutes!",
          image: "/direction 2.png",
          icon: Droplets,
        },
        {
          number: 3,
          title: "Enjoy & Share The Goodness",
          description:
            "Serve with fufu, pounded yam, rice, or your favorite side. Enjoy rich, authentic Nigerian soup with family and friends.",
          image: "/direction 3.png",
          icon: Users,
        },
      ].map((step) => (
        <div key={step.number} className="text-center">
          <div className="relative mx-auto mb-6 flex h-40 w-40 items-center justify-center rounded-full bg-white/10">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-8 border-white/20 bg-[#f7eadf]">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -right-1 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#c9252d] text-xl font-extrabold text-white shadow-lg">
              {step.number}
            </div>

            <div className="absolute -bottom-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#c9252d]">
              <step.icon size={20} />
            </div>
          </div>

          <h3 className="mx-auto max-w-[230px] text-xl font-extrabold leading-tight">
            {step.title}
          </h3>

          <p className="mx-auto mt-3 max-w-[270px] text-sm leading-relaxed text-white/80">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Why Choose MASIX Section */}

      {/* <section className="py-16 bg-background">

        <div className="container mx-auto px-4">

          <div className="text-center mb-12">

            <h2 className="text-3xl md:text-4xl font-bold mb-4">

              Why Choose <span className="text-accent">MASIX</span>

            </h2>

            <p className="text-muted-foreground max-w-2xl mx-auto">

              Premium flavor, culture, and convenience—brought together in every pack

            </p>

          </div>



          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div className="relative">

              <div className="relative w-full h-[400px] rounded-full overflow-hidden">

                <Image

                  src="/center food.jpg"

                  alt="Authentic Nigerian soup prepared at home"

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

      </section> */}
      <section className="bg-background px-4 py-16 md:py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
              <span className="text-[#063d24]">Why Choose</span>{" "}
              <span className="text-[#b9151b]">MASIX Foods</span>
            </h2>

            <div className="mx-auto mt-4 flex max-w-xs items-center justify-center gap-3">
              <span className="h-px flex-1 bg-[#063d24]/30" />
              <Leaf size={18} className="text-[#063d24]" />
              <span className="h-px flex-1 bg-[#063d24]/30" />
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#333333] md:text-base">
              We're committed to bringing you authentic Nigerian flavors with
              quality, convenience, and care in every pack.
            </p>
          </div>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative mx-auto w-full max-w-[470px]">
              <div className="relative aspect-square overflow-hidden   bg-[#f4e5d8]">
                <Image
                  src="/whyChooseUs.jpeg"
                  alt="MASIX Nigerian soup mixes with natural ingredients"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-4 left-6 hidden rounded-full bg-[#faf3ea] p-3 shadow-md md:block">
                <Leaf size={28} className="text-[#063d24]" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
              {[
                {
                  icon: Leaf,
                  title: "Natural Ingredients",
                  description:
                    "Made with carefully selected, high-quality ingredients. No artificial additives or preservatives.",
                },
                {
                  icon: Soup,
                  title: "Authentic Nigerian Taste",
                  description:
                    "Enjoy the rich, traditional taste of Egusi, Bitter Leaf, and Banga—just like home.",
                },
                {
                  icon: Timer,
                  title: "Ready In Minutes",
                  description:
                    "Simple to prepare. Just add palm oil, your protein, and water. Delicious soup in minutes.",
                },
                {
                  icon: ShieldCheck,
                  title: "Trusted Quality",
                  description:
                    "Produced with the highest standards to ensure safety, consistency, and satisfaction.",
                },
              ].map((feature, index) => (
                <div
                  key={feature.title}
                  className={`flex flex-col items-center px-6 py-8 text-center ${
                    index === 0 || index === 2
                      ? "sm:border-r sm:border-[#e5d8ca]"
                      : ""
                  } ${
                    index === 0 || index === 1
                      ? "border-b border-[#e5d8ca]"
                      : ""
                  }`}
                >
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#d7c9b9] bg-[#063d24] text-white shadow-sm">
                    <feature.icon size={38} strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-2 max-w-[190px] text-xl font-extrabold leading-tight text-[#063d24]">
                    {feature.title}
                  </h3>

                  <p className="max-w-[220px] text-sm leading-relaxed text-[#333333]">
                    {feature.description}
                  </p>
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
              What Our <span className="text-accent">Customers</span> Say
            </h2>

            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real stories from people who bring authentic West African flavor
              into their kitchens with MASIX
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
                      <h4 className="font-semibold text-lg">
                        {testimonial.name}
                      </h4>

                      <div className="flex gap-1 mt-1">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-accent text-accent"
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {testimonial.comment}
                  </p>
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

      {/* Newsletter Subscription Section */}

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with <span className="text-accent">MASIX</span>
            </h2>

            <p className="text-lg mb-8 text-primary-foreground/90">
              Subscribe to our newsletter for new product launches, recipe
              inspiration, and exclusive offers on our soup mixes.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <NewsletterSubscription
                variant="default"
                title="Join Our Newsletter"
                description="Get product updates, cooking tips, and exclusive deals delivered to your inbox."
                showNames={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                <span className="text-accent">Premium</span> Flavor,{" "}
                <span className="text-accent">Authentic</span> Heritage
              </h2>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether you're reconnecting with home or discovering African
                cuisine for the first time, MASIX brings premium flavor,
                culture, and convenience together in every pack.
              </p>

              <Link href="/menu">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white"
                >
                  Shop Soup Mixes
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="relative w-full  h-[400px] rounded-l-full overflow-hidden">
                <Image
                  src="/healthy-almond-vegetables-stew-1024x576 1.jpg"
                  alt="Homemade Nigerian soup with MASIX instant mix"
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
  );
}
