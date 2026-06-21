import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FaTiktok } from "react-icons/fa6"

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="font-bold text-xl">
                Masix <span className="text-accent">Foods</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium instant Nigerian soup mixes—authentic West African flavor, natural ingredients, ready in minutes.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-gray-400 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">Subscribe for product updates, recipes, and special offers</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
              />
              <Button className="bg-accent hover:bg-accent/90 text-white">Subscribe</Button>
            </div>
             <div className="flex  mt-6 ">
                                  <a
                                    href="https://www.instagram.com/masixfoods?igsh=YjJtcjFuZXkwMnZw"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                                  >
                                    <Instagram className="h-5 w-5" />
                                    <span className="sr-only">Instagram</span>
                                  </a>
                                  <a
                                    href="https://www.facebook.com/share/18z2jut5h4/?mibextid=wwXIfr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                                  >
                                    <Facebook className="h-5 w-5" />
                                    <span className="sr-only">Facebook</span>
                                  </a>
                                  <a
                                    href="https://www.tiktok.com/@masix_foods?_r=1&_t=ZS-97OCHXmFRzx"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-primary/10 hover:bg-primary hover:text-primary-foreground p-3 rounded-lg transition-colors"
                                  >
                                    <FaTiktok className="h-5 w-5" />
                                    <span className="sr-only">Tiktok</span>
                                  </a>
                                </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">© 2025 Masix Foods. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
