"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl">🍌</div>
            <span className="font-bold text-xl text-foreground">Nano Banana</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#cases" className="text-foreground hover:text-primary transition-colors">
              Cases
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              Testimonials
            </a>
            <a href="#faq" className="text-foreground hover:text-primary transition-colors">
              FAQ
            </a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors">
              Try Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#features" className="block py-2 text-foreground hover:text-primary">
              Features
            </a>
            <a href="#cases" className="block py-2 text-foreground hover:text-primary">
              Cases
            </a>
            <a href="#testimonials" className="block py-2 text-foreground hover:text-primary">
              Testimonials
            </a>
            <a href="#faq" className="block py-2 text-foreground hover:text-primary">
              FAQ
            </a>
            <button className="w-full bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors">
              Try Now
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
