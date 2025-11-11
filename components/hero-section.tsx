"use client"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background via-background to-secondary py-20 md:py-32 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Transform Images with <span className="text-primary">AI Magic</span>
            </h1>

            <p className="text-lg text-muted-foreground text-balance">
              Simply describe what you want to change, and our advanced AI will transform your images instantly. No
              editing skills required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent transition-colors shadow-lg hover:shadow-xl">
                Start Editing Free
              </button>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors">
                Watch Demo
              </button>
            </div>

            {/* Trust indicators */}
            <div className="pt-4 space-y-2">
              <p className="text-sm text-muted-foreground">Trusted by creators & professionals</p>
              <div className="flex gap-4 flex-wrap">
                <span className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                  No Credit Card
                </span>
                <span className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                  30 Free Edits
                </span>
                <span className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                  99% Accuracy
                </span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="relative w-full aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/30 overflow-hidden shadow-2xl">
              {/* Image preview placeholder */}
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🎨</div>
                  <p className="text-muted-foreground text-sm">Your image will appear here</p>
                  <p className="text-xs text-muted-foreground">Upload and describe your edits</p>
                </div>
              </div>

              {/* Accent corner decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-2xl" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-2 rounded-full shadow-lg text-sm font-semibold whitespace-nowrap">
              ⚡ Lightning Fast
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
