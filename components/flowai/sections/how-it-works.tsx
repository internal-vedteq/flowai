"use client"

import { cn } from "@/lib/utils"
import { Lightbulb, Users2, Rocket, ArrowRight } from "lucide-react"

const steps = [
  { 
    n: 1, 
    icon: Lightbulb,
    title: "Define Your Vision", 
    desc: "Start with a goal, set milestones, and let our AI craft the perfect project structure for your team.",
  },
  { 
    n: 2, 
    icon: Users2,
    title: "Assign & Collaborate", 
    desc: "Break work into intelligent tasks, assign owners, and watch as FlowAI optimizes your workflow.",
  },
  { 
    n: 3, 
    icon: Rocket,
    title: "Execute & Deliver", 
    desc: "Monitor progress in real-time, adapt with AI suggestions, and ship exceptional products on time.",
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div 
        aria-hidden 
        className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.7 0.1 200 / 0.2) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
            <span className="text-sm font-medium text-primary">Simple Process</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Three steps to
            <br />
            <span className="text-gold-gradient">exceptional results</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From idea to execution, FlowAI guides your journey.
          </p>
        </div>

        {/* Steps */}
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Connecting line */}
            <div 
              aria-hidden 
              className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block"
              style={{ marginLeft: "31px" }}
            />

            <ol className="space-y-8">
              {steps.map((step, index) => (
                <li 
                  key={step.n}
                  className={cn(
                    "group relative flex gap-6 md:gap-8",
                    "rounded-2xl border border-border/30 p-6 md:p-8",
                    "glass-card hover-lift",
                    "transition-all duration-300"
                  )}
                >
                  {/* Step number with icon */}
                  <div className="relative flex-shrink-0">
                    <div 
                      className={cn(
                        "relative z-10 grid h-16 w-16 place-items-center rounded-2xl",
                        "gold-gradient text-primary-foreground",
                        "shadow-[0_4px_20px_rgba(212,175,55,0.3)]",
                        "transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_30px_rgba(212,175,55,0.4)]"
                      )}
                    >
                      <step.icon className="h-7 w-7" />
                    </div>
                    {/* Glow effect */}
                    <div 
                      aria-hidden 
                      className="absolute inset-0 rounded-2xl blur-xl opacity-40 transition-opacity duration-300 group-hover:opacity-60"
                      style={{ background: "oklch(0.85 0.12 85 / 0.3)" }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-primary">Step {step.n}</span>
                      {index < steps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground/50 hidden sm:block" />
                      )}
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
