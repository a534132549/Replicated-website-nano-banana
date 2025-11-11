"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "How does Nano Banana work?",
    answer:
      "Nano Banana uses advanced AI technology to understand your text descriptions and apply intelligent edits to your images. Simply upload an image, describe what you want to change, and our AI processes the request and delivers the edited image within seconds.",
  },
  {
    id: 2,
    question: "What image formats are supported?",
    answer:
      "We support all common image formats including PNG, JPG, JPEG, WebP, and GIF. Maximum file size is 10MB. For the best results, we recommend using high-quality source images.",
  },
  {
    id: 3,
    question: "Is my data private and secure?",
    answer:
      "Absolutely. All your images and data are encrypted and processed securely on our servers. We never store your original images after processing, and we never share your data with third parties. Your privacy is our priority.",
  },
  {
    id: 4,
    question: "How many free edits do I get?",
    answer:
      "New users get 30 free edits to try out Nano Banana. After that, you can choose from flexible subscription plans starting at $9.99/month for unlimited edits, or pay-as-you-go if you prefer.",
  },
  {
    id: 5,
    question: "Can I use edited images commercially?",
    answer:
      "Yes! All images edited with Nano Banana can be used for commercial purposes. Whether you are a content creator, business owner, or photographer, you have full rights to use your edited images however you wish.",
  },
  {
    id: 6,
    question: "What if I am not happy with the result?",
    answer:
      "We stand behind our technology with a 100% satisfaction guarantee. If the AI edit does not meet your expectations, you can retake the edit for free or get a full refund of your credits, no questions asked.",
  },
]

export function FAQ() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggleExpanded = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">Everything you need to know about Nano Banana</p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqItems.map((item) => (
            <div key={item.id} className="border border-border rounded-lg overflow-hidden transition-all">
              <button
                onClick={() => toggleExpanded(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
              >
                <span className="text-left font-semibold text-foreground text-balance">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    expandedId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedId === item.id && (
                <div className="px-6 py-4 bg-secondary/30 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-4">Our support team is here to help. Reach out anytime.</p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-colors font-semibold">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}
