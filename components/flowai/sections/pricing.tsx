"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check, Sparkles, ArrowRight } from "lucide-react"

const plans = [
  { 
    name: "Starter", 
    price: "$0", 
    period: "forever",
    description: "Perfect for individuals getting started",
    features: [
      "Up to 3 projects",
      "2 team members",
      "Basic analytics",
      "Community support",
      "1GB storage"
    ],
    cta: "Start Free",
    highlighted: false
  },
  { 
    name: "Professional", 
    price: "$29", 
    period: "per month",
    description: "For growing teams who need more power",
    features: [
      "Unlimited projects",
      "Up to 25 team members",
      "Advanced AI insights",
      "Priority support",
      "100GB storage",
      "Custom integrations",
      "API access"
    ],
    cta: "Start Trial",
    highlighted: true
  },
  { 
    name: "Enterprise", 
    price: "Custom", 
    period: "tailored",
    description: "For organizations demanding excellence",
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Dedicated account manager",
      "Custom SLAs",
      "SSO & SAML",
      "Audit logs",
      "On-premise option"
    ],
    cta: "Contact Sales",
    highlighted: false
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      {/* Background accents */}
      <div 
        aria-hidden 
        className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(ellipse, oklch(0.85 0.12 85 / 0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Transparent Pricing</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Invest in
            <br />
            <span className="text-gold-gradient">your success</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={cn(
                "group relative rounded-2xl border p-8",
                "transition-all duration-300",
                plan.highlighted 
                  ? "border-primary/50 bg-gradient-to-b from-primary/10 to-transparent scale-105 shadow-[0_20px_60px_rgba(212,175,55,0.15)]" 
                  : "border-border/30 glass-card hover-lift"
              )}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="rounded-full gold-gradient px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="font-serif text-xl font-semibold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className={cn(
                    "font-serif text-4xl font-semibold",
                    plan.highlighted && "text-gold-gradient"
                  )}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={cn(
                      "mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full",
                      plan.highlighted 
                        ? "gold-gradient text-primary-foreground" 
                        : "bg-primary/10 text-primary"
                    )}>
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button 
                asChild 
                className={cn(
                  "w-full rounded-xl h-12 font-medium",
                  "transition-all duration-300",
                  plan.highlighted 
                    ? "gold-gradient text-primary-foreground shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.4)]" 
                    : "border border-border/50 bg-transparent hover:bg-primary/5 hover:border-primary/30 text-foreground"
                )}
              >
                <Link href="/signup">
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Trust note */}
        <p className="mt-12 text-center text-sm text-muted-foreground">
          All plans include a 14-day free trial. Cancel anytime, no questions asked.
        </p>
      </div>
    </section>
  )
}
