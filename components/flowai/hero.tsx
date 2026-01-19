"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, Play, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative mt-8 overflow-hidden py-20 md:py-28 lg:py-36">
      {/* Ambient background effects */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Central glow */}
        <div 
          className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, oklch(0.85 0.12 85 / 0.15) 0%, transparent 70%)",
          }}
        />
        {/* Secondary glow */}
        <div 
          className="absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.1 200 / 0.2) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(oklch(0.98 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.98 0 0) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm animate-fade-up">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Introducing FlowAI Enterprise</span>
        </div>

        {/* Main Headline */}
        <h1 
          className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="text-balance">
            The fastest and most powerful
            <br />
            <span className="text-gold-gradient">platform for building AI products</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p 
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Build transformative AI experiences powered by industry-leading models and tools. 
          Empower your team to create at the speed of thought.
        </p>

        {/* CTA Buttons */}
        <div 
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Button
            asChild
            size="lg"
            className={cn(
              "h-14 rounded-full px-8 text-base font-medium",
              "gold-gradient text-primary-foreground",
              "shadow-[0_4px_30px_rgba(212,175,55,0.3)]",
              "hover:shadow-[0_8px_40px_rgba(212,175,55,0.4)]",
              "transition-all duration-300 hover:scale-[1.02]"
            )}
          >
            <Link href="/signup">
              Start building
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline" 
            size="lg"
            className={cn(
              "h-14 rounded-full px-8 text-base font-medium",
              "border-border/50 bg-card/50 backdrop-blur-sm",
              "hover:bg-card hover:border-primary/30",
              "transition-all duration-300"
            )}
          >
            <Link href="#how-it-works" aria-label="Watch demo">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Link>
          </Button>
        </div>

        {/* Trust indicators */}
        <div 
          className="mt-16 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <p className="mb-6 text-sm uppercase tracking-widest text-muted-foreground/60">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {["Acme Corp", "Quantum", "Nexus", "Horizon", "Vertex"].map((company, i) => (
              <div 
                key={company}
                className="text-lg font-semibold text-muted-foreground/40 transition-colors duration-300 hover:text-muted-foreground/60"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
