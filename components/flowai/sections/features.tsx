"use client"

import { cn } from "@/lib/utils"
import { Zap, LineChart, Users, Shield, Sparkles, Globe } from "lucide-react"

const features = [
  { 
    icon: Zap,
    title: "Lightning Fast",
    desc: "Create projects, assign tasks, and set timelines in seconds. Our AI anticipates your needs.",
    accentColor: "oklch(0.85 0.12 85)"
  },
  { 
    icon: LineChart,
    title: "Real-time Analytics",
    desc: "Track progress with intelligent dashboards that surface insights automatically.",
    accentColor: "oklch(0.7 0.1 200)"
  },
  { 
    icon: Users,
    title: "Seamless Collaboration",
    desc: "Keep your team aligned with smart notifications, comments, and mentions.",
    accentColor: "oklch(0.75 0.12 150)"
  },
  { 
    icon: Shield,
    title: "Enterprise Security",
    desc: "Bank-grade encryption and compliance certifications protect your sensitive data.",
    accentColor: "oklch(0.7 0.1 280)"
  },
  { 
    icon: Sparkles,
    title: "AI-Powered Insights",
    desc: "Let our AI suggest optimizations, identify bottlenecks, and predict outcomes.",
    accentColor: "oklch(0.85 0.12 85)"
  },
  { 
    icon: Globe,
    title: "Global Scale",
    desc: "Deploy worldwide with edge infrastructure that ensures sub-100ms latency everywhere.",
    accentColor: "oklch(0.75 0.1 45)"
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div 
        aria-hidden 
        className="absolute left-0 top-1/2 -translate-y-1/2 h-[600px] w-[400px] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.85 0.12 85 / 0.2) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Flagship Features</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Everything you need to
            <br />
            <span className="text-gold-gradient">build at scale</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful features for teams who demand excellence. No compromises.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className={cn(
                "group relative rounded-2xl border border-border/30 p-6",
                "glass-card hover-lift",
                "transition-all duration-300"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div 
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${feature.accentColor} 0%, color-mix(in oklch, ${feature.accentColor} 70%, transparent) 100%)`,
                  boxShadow: `0 4px 20px color-mix(in oklch, ${feature.accentColor} 25%, transparent)`
                }}
              >
                <feature.icon className="h-6 w-6 text-background" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>

              {/* Hover glow effect */}
              <div 
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 30% 30%, color-mix(in oklch, ${feature.accentColor} 8%, transparent), transparent 70%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
