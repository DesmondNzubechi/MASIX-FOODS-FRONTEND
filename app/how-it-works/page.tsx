// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import Image from "next/image"
// import Link from "next/link"

// export default function HowItWorksPage() {
//   const steps = [
//     {
//       number: 1,
//       title: "Shop Your Favorite Mix",
//       description:
//         "Browse our collection of premium instant Nigerian soup mixes—Egusi, Bitter Leaf, and Banga. Each pack is crafted with natural ingredients and no added preservatives, delivering authentic West African flavor you can trust.",
//       icon: "/work1.png",
//     },
//     {
//       number: 2,
//       title: "Add Palm Oil, Water & Protein",
//       description:
//         "Once your order arrives, preparing your soup is simple. Add palm oil, water, and your preferred protein—fish, meat, or seafood—to the mix. Stir and simmer for a deeply satisfying, homemade-style soup in minutes.",
//       icon: "/work2.png",
//     },
//     {
//       number: 3,
//       title: "Serve & Savor",
//       description:
//         "Pair your finished soup with fufu, pounded yam, rice, or your favorite side. Share the experience with family and friends—whether you're reconnecting with home or exploring African cuisine for the first time.",
//       icon: "/work3.png",
//     },
//   ]

//   return (
//     <div className="min-h-screen">
//       <Header />

//       {/* Page Header */}
//       <section className="py-16 bg-secondary">
//         <div className="container mx-auto px-4">
//           <div className="text-center">
//             <h1 className="text-4xl md:text-5xl font-bold mb-4">
//               How <span className="text-accent">MASIX</span> Works
//             </h1>
//             <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
//               From shopping our soup mixes to serving a rich, traditional Nigerian meal at home—here's how easy it is to
//               bring authentic West African flavor to your kitchen.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Steps Section */}
//       <section className="py-20 bg-background">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto space-y-24">
//             {steps.map((step, index) => (
//               <div
//                 key={step.number}
//                 className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
//               >
//                 {/* Icon/Image */}
//                 <div className="flex-1">
//                   <div className="relative">
//                     <div className="w-80 h-80 mx-auto rounded-full bg-secondary border-8 border-accent/20 overflow-hidden">
//                       <Image src={step.icon || "/placeholder.svg"} alt={step.title} fill className="object-cover" />
//                     </div>
//                     <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg">
//                       {step.number}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="flex-1 text-center md:text-left">
//                   <h2 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h2>
//                   <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-primary text-primary-foreground">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Taste the Difference?</h2>
//             <p className="text-lg mb-8 text-primary-foreground/90 leading-relaxed">
//               Three iconic soups. One unforgettable experience. Shop our premium instant soup mixes and enjoy authentic
//               Nigerian flavor in minutes.
//             </p>
//             <Link href="/menu">
//               <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
//                 Shop Soup Mixes
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   )
// }

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {
  Leaf,
  ShieldCheck,
  Clock3,
  ChefHat,
  Wheat,
  Soup,
  Utensils,
  CookingPot,
  Plus,
  MoveRight,
} from "lucide-react"

export default function HowItWorksPage() {
  const steps = [
    {
      number: "1",
      title: "Crafted From Authentic Ingredients",
      description:
        "Our soup mixes are made with carefully selected ingredients inspired by traditional Nigerian cooking. From premium melon seeds for Egusi, to fresh bitter leaf and palm fruit goodness for Banga, every pack is designed to deliver authentic flavor.",
      image: "/how it works image 1.png",
    },
    {
      number: "2",
      title: "Expertly Blended For Convenience",
      description:
        "We do the hard work for you. Our carefully formulated soup mixes bring together the essential ingredients needed to create rich, flavorful soups while reducing preparation time and complexity.",
      image: "/how it works image 2.png",
    },
    {
      number: "3",
      title: "Enjoy The Taste Of Home",
      description:
        "Simply prepare according to the instructions and enjoy delicious Nigerian soups with your favorite swallow or side dish. Whether you’re at home, abroad, or exploring African cuisine, MASIX delivers authentic flavor in every serving.",
      image: "/family eating.png",
    },
  ]

  const benefits = [
    { icon: Leaf, label: "Quality Ingredients" },
    { icon: ShieldCheck, label: "No Added Preservatives" },
    { icon: ChefHat, label: "Authentic Recipes" },
    { icon: Clock3, label: "Time Saving" },
  ]

  const foodPairings = [
    { icon: Wheat, label: "Fufu" },
    { icon: CookingPot, label: "Pounded Yam" },
    { icon: Soup, label: "Eba" },
    { icon: Utensils, label: "Semovita" },
    { icon: Soup, label: "Rice" },
    { icon: Plus, label: "& More" },
  ]

  return (
    <div className="min-h-screen bg-[#ffffff]  text-[#171717]">
      <Header />

      <section className="px-4 py-14 bg-[#f8efe6] mb-[30px] md:py-20">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            How Masix <span className="text-[#d71920]">Foods</span> Works
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#2f2f2f] md:text-lg">
            From authentic ingredients to rich homemade flavor, MASIX brings
            tradition, quality, and convenience together in every pack.
          </p>
        </div>
      </section>

      <section className="px-4 ] pb-20">
        <div className="container mx-auto max-w-6xl space-y-8">
          {steps.map((step, index) => (
            <div className="bg-[#ffffff] p-6 rounded-[2rem] border border-[#e9cfc3] shadow-sm">
            <div
              key={step.number}
              className={`flex flex-col rounded-[2rem] bg-[#f7eadf] items-center gap-8   p-6  md:gap-12 md:p-8 ${
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
             

              <div className="relative bg-[#f7eadf]  w-full md:w-1/2">
                <div className="relative  h-[280px] overflow-hidden rounded-[1.7rem] md:h-[360px]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="absolute -left-3 -top-3 rounded-full bg-white p-3 shadow-lg">
                  <Leaf size={20} className="text-[#0f4b2f]" />
                </div>

                <div className="absolute -bottom-3 -right-3 rounded-full bg-white p-3 shadow-lg">
                  <CookingPot size={20} className="text-[#d71920]" />
                </div>
              </div>

              <div className="relative w-full md:w-1/2">
                <MoveRight
                  className="absolute -left-12 top-4 hidden text-[#d71920] md:block"
                  size={34}
                />

                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-3xl font-extrabold text-white shadow-[0_8px_20px_rgba(215,25,32,0.3)]">
                    {step.number}
                  </div>

                  <h2 className="text-2xl font-extrabold leading-tight text-[#0f4b2f] md:text-4xl">
                    {step.title}
                  </h2>
                </div>

                <p className="max-w-xl text-base leading-relaxed text-[#333333] md:text-lg">
                  {step.description}
                </p>

                {step.number === "2" && (
                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {benefits.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col items-center rounded-2xl bg-[#f7eadf] px-4 py-4 text-center"
                      >
                        <item.icon size={30} className="mb-3 text-[#0f4b2f]" />

                        <span className="text-sm font-semibold text-[#0f4b2f]">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {step.number === "3" && (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {foodPairings.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-2"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9c0b3] ">
                          <item.icon size={20} className="text-[#0f4b2f]" />
                        </div>

                        <span className="text-xs font-medium text-[#0f4b2f]">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                </div>
                </div>
           </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0f4b2f] px-4 py-16 text-white">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-xl  font-extrabold md:text-3xl">
            Ready To Enjoy Authentic Nigerian Soup?
          </h2>

          <p className="mt-5 text-l leading-relaxed text-white/90">
            Three iconic soups. One unforgettable experience. Shop MASIX instant
            soup mixes and enjoy rich homemade flavor in minutes.
          </p>

          <Link href="/menu" className="mt-8 inline-block">
            <Button
              size="lg"
              className="rounded-full bg-[#d71920] px-8 py-6 text-base font-bold text-white hover:bg-[#b9141a]"
            >
              Shop Soup Mixes
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}