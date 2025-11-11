"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X, Loader2 } from "lucide-react"

export function ImageUpload() {
  const [image, setImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const handleEdit = async () => {
    if (!image || !prompt.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: image,
          prompt: prompt,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image")
      }

      if (data.success) {
        // 将生成的图片添加到图片库
        setGeneratedImages((prev) => [data.result, ...prev])
      }
    } catch (err: any) {
      console.error("Error:", err)
      setError(err.message || "An error occurred while generating the image")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setImage(null)
    setPrompt("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <section id="features" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Edit Your Images with <span className="text-primary">Simple Text</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Upload an image and describe what you want to change. Our AI will do the rest.
          </p>
        </div>

        <div className="bg-background rounded-2xl border-2 border-border shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 min-h-96">
            {/* Upload Area */}
            <div
              onDrop={handleDragDrop}
              onDragOver={handleDragOver}
              className="p-8 flex flex-col items-center justify-center border-r border-border cursor-pointer hover:bg-secondary/50 transition-colors"
              onClick={() => !image && fileInputRef.current?.click()}
            >
              {image ? (
                <div className="w-full h-full flex flex-col items-center justify-center">
                  <img src={image || "/placeholder.svg"} alt="Uploaded" className="max-w-full max-h-64 rounded-lg" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleClear()
                    }}
                    className="mt-4 p-2 hover:bg-destructive/20 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-destructive" />
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <Upload className="w-12 h-12 text-primary mx-auto" />
                  <div>
                    <p className="font-semibold text-foreground">Drag & drop your image here</p>
                    <p className="text-sm text-muted-foreground">or click to browse</p>
                  </div>
                  <p className="text-xs text-muted-foreground">PNG, JPG, WebP up to 10MB</p>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </div>

            {/* Prompt Area */}
            <div className="p-8 flex flex-col">
              <div className="flex-1 space-y-4">
                <label className="block text-sm font-semibold text-foreground">What do you want to change?</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g., 'Make the sky more vibrant', 'Remove the person in the background', 'Change the lighting to sunset colors'"
                  className="w-full h-32 p-4 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <button
                onClick={handleEdit}
                disabled={!image || !prompt.trim() || isLoading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isLoading ? "Processing..." : "Generate Now"}
              </button>

              {error && (
                <div className="mt-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  {error}
                </div>
              )}

              {image && (
                <button
                  onClick={handleClear}
                  className="w-full mt-2 border border-border text-foreground py-2 rounded-lg font-semibold hover:bg-secondary/50 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Output Gallery */}
        {generatedImages.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-foreground mb-6">Output Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedImages.map((genImage, index) => {
                // 确保 genImage 是字符串
                const imageData = typeof genImage === 'string' ? genImage : String(genImage);
                const isImageUrl = imageData.startsWith("http") || imageData.startsWith("data:image");

                return (
                  <div key={index} className="bg-background rounded-lg border border-border overflow-hidden shadow-lg">
                    <div className="p-4">
                      <div className="aspect-square bg-secondary/30 rounded-lg flex items-center justify-center overflow-hidden">
                        {isImageUrl ? (
                          <img
                            src={imageData}
                            alt={`Generated ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="p-4 text-sm text-muted-foreground whitespace-pre-wrap">
                            {imageData}
                          </div>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Generated #{generatedImages.length - index}
                        </span>
                        {isImageUrl && (
                          <button
                            onClick={() => {
                              const link = document.createElement("a")
                              link.href = imageData
                              link.download = `generated-${Date.now()}.png`
                              link.click()
                            }}
                            className="text-sm text-primary hover:underline"
                          >
                            Download
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Features List */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-background rounded-lg border border-border">
            <div className="text-2xl mb-2">✨</div>
            <h3 className="font-semibold text-foreground mb-2">Smart Detection</h3>
            <p className="text-sm text-muted-foreground">
              AI understands your intent and applies changes intelligently
            </p>
          </div>
          <div className="p-6 bg-background rounded-lg border border-border">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-foreground mb-2">Lightning Speed</h3>
            <p className="text-sm text-muted-foreground">Get your edited images in seconds, not minutes</p>
          </div>
          <div className="p-6 bg-background rounded-lg border border-border">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-semibold text-foreground mb-2">Natural Results</h3>
            <p className="text-sm text-muted-foreground">Results look professional and authentic every time</p>
          </div>
        </div>
      </div>
    </section>
  )
}
