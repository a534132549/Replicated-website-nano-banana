"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Case {
  id: number
  title: string
  description: string
  beforeEmoji: string
  afterEmoji: string
  category: string
}

const cases: Case[] = [
  {
    id: 1,
    title: "Background Removal",
    description: "Remove unwanted backgrounds instantly with pixel-perfect precision",
    beforeEmoji: "📸",
    afterEmoji: "✨",
    category: "Photo Editing",
  },
  {
    id: 2,
    title: "Color Enhancement",
    description: "Boost vibrancy and adjust colors to make images pop",
    beforeEmoji: "🌅",
    afterEmoji: "🌞",
    category: "Adjustment",
  },
  {
    id: 3,
    title: "Object Removal",
    description: "Remove unwanted objects while maintaining natural appearance",
    beforeEmoji: "🗑️",
    afterEmoji: "🎯",
    category: "Retouching",
  },
  {
    id: 4,
    title: "Style Transfer",
    description: "Apply artistic styles to transform your photos",
    beforeEmoji: "🖼️",
    afterEmoji: "🎨",
    category: "Creative",
  },
  {
    id: 5,
    title: "Upscaling",
    description: "Enhance image resolution while preserving quality",
    beforeEmoji: "📷",
    afterEmoji: "🔍",
    category: "Enhancement",
  },
  {
    id: 6,
    title: "Shadow Fix",
    description: "Perfect lighting adjustments for professional-looking photos",
    beforeEmoji: "🌑",
    afterEmoji: "💡",
    category: "Lighting",
  },
]

export function CasesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Photo Editing", "Adjustment", "Retouching", "Creative", "Enhancement", "Lighting"]

  const filteredCases = selectedCategory === "All" ? cases : cases.filter((c) => c.category === selectedCategory)

  const displayedCases = filteredCases.slice(activeIndex, activeIndex + 3)

  const handleNext = () => {
    if (activeIndex + 3 < filteredCases.length) {
      setActiveIndex(activeIndex + 3)
    }
  }

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(Math.max(0, activeIndex - 3))
    }
  }

  return (
    <section id="cases" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Real-World <span className="text-primary">Transformations</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">See what our users have accomplished with Nano Banana</p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat)
                  setActiveIndex(0)
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cases Grid */}
        <div className="mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            {displayedCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-secondary rounded-xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-4 mb-4">
                  <div className="text-4xl">{caseItem.beforeEmoji}</div>
                  <div className="flex items-center justify-center text-muted-foreground">→</div>
                  <div className="text-4xl">{caseItem.afterEmoji}</div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{caseItem.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{caseItem.description}</p>
                <span className="inline-block text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {caseItem.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        {filteredCases.length > 3 && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="p-2 rounded-lg border border-border hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: Math.ceil(filteredCases.length / 3) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i * 3)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i * 3 === activeIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={activeIndex + 3 >= filteredCases.length}
              className="p-2 rounded-lg border border-border hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-border">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">50K+</p>
            <p className="text-muted-foreground">Images Transformed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">99%</p>
            <p className="text-muted-foreground">User Satisfaction</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</p>
            <p className="text-muted-foreground">Always Available</p>
          </div>
        </div>
      </div>
    </section>
  )
}
