"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  avatar: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Content Creator",
    content:
      "Nano Banana has completely transformed my workflow. What used to take hours in Photoshop now takes minutes. The AI is incredibly smart about understanding my edits.",
    avatar: "👩‍💼",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "E-commerce Manager",
    content:
      "Our product photo editing time has dropped by 80%. The quality is exceptional and the natural-looking results have improved our conversion rates significantly.",
    avatar: "👨‍💼",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Photographer",
    content:
      "I was skeptical at first, but Nano Banana handles retouching with the finesse of a professional. It is now my go-to tool for batch editing and quick adjustments.",
    avatar: "👩‍🦰",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "Marketing Director",
    content:
      "The learning curve is practically zero. Our team was productive within minutes. This tool has become indispensable for our social media campaigns.",
    avatar: "👨‍🦱",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Graphic Designer",
    content:
      "The AI understands context beautifully. I can describe complex edits in natural language and it executes them perfectly. Highly recommended for any designer.",
    avatar: "👩‍🎨",
    rating: 5,
  },
  {
    id: 6,
    name: "James Roberts",
    role: "Real Estate Agent",
    content:
      "Perfect for property listings. The lighting adjustments and enhancement features make our photos look premium. Investment paid for itself in the first week.",
    avatar: "👨‍💼",
    rating: 5,
  },
]

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const getVisibleTestimonials = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(activeIndex + i) % testimonials.length])
    }
    return visible
  }

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loved by <span className="text-primary">Thousands</span>
          </h2>
          <p className="text-lg text-muted-foreground">See what our users are saying about Nano Banana</p>
        </div>

        {/* Testimonials Grid */}
        <div className="mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-background rounded-xl p-8 border border-border hover:shadow-lg transition-shadow flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground mb-6 flex-1 italic">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {Array.from({ length: testimonials.length }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === activeIndex ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Trust Section */}
        <div className="mt-16 pt-12 border-t border-border">
          <p className="text-center text-sm text-muted-foreground mb-6">TRUSTED BY INDUSTRY LEADERS</p>
          <div className="grid md:grid-cols-4 gap-8 items-center justify-items-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary mb-2">4.9★</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary mb-2">12K+</p>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary mb-2">98%</p>
              <p className="text-sm text-muted-foreground">Retention Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary mb-2">2M+</p>
              <p className="text-sm text-muted-foreground">Edits Processed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
