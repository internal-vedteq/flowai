"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { ArrowRight, Mail, Lock, User, Sparkles, Check } from "lucide-react"

const benefits = [
  "Unlimited AI-powered insights",
  "Real-time collaboration tools",
  "Enterprise-grade security",
  "Priority customer support"
]

export default function SignUpPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast({ title: "Account created", description: "Welcome to FlowAI. Let's get started!" })
    setIsLoading(false)
    router.push("/")
  }

  return (
    <main className="relative min-h-dvh flex items-center justify-center px-4 py-16">
      {/* Background effects */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div 
          className="absolute left-1/4 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, oklch(0.85 0.12 85 / 0.1) 0%, transparent 70%)",
          }}
        />
        <div 
          className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.1 200 / 0.15) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="w-full max-w-5xl grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
        {/* Left side - Benefits */}
        <div className="hidden lg:block">
          <Link href="/" className="flex items-center gap-3 group mb-8">
            <div className="relative">
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md transition-all group-hover:blur-lg" />
              <div className="relative grid h-12 w-12 place-items-center rounded-xl gold-gradient text-primary-foreground text-lg font-bold shadow-lg">
                F
              </div>
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight">FlowAI</span>
          </Link>

          <h1 className="font-serif text-4xl font-semibold tracking-tight mb-4">
            Start building
            <br />
            <span className="text-gold-gradient">exceptional products</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Join thousands of teams who trust FlowAI to streamline their workflows and deliver outstanding results.
          </p>

          <ul className="space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <div className="grid h-6 w-6 place-items-center rounded-full gold-gradient text-primary-foreground">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-muted-foreground">{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Testimonial */}
          <div className="mt-12 p-6 rounded-2xl border border-border/30 glass-card">
            <p className="text-muted-foreground italic mb-4">
              &quot;FlowAI transformed how our team collaborates. We shipped our product 3x faster than expected.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-secondary grid place-items-center font-semibold text-sm">
                JD
              </div>
              <div>
                <div className="font-medium text-sm">James Davidson</div>
                <div className="text-xs text-muted-foreground">CTO at Horizon</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="w-full max-w-md mx-auto lg:mx-0">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center justify-center gap-3 group mb-8 lg:hidden">
            <div className="relative">
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md transition-all group-hover:blur-lg" />
              <div className="relative grid h-12 w-12 place-items-center rounded-xl gold-gradient text-primary-foreground text-lg font-bold shadow-lg">
                F
              </div>
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight">FlowAI</span>
          </Link>

          {/* Card */}
          <div className={cn(
            "rounded-2xl border border-border/30 p-8",
            "glass-card",
            "shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          )}>
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl font-semibold mb-2">Create your account</h2>
              <p className="text-muted-foreground">Start your 14-day free trial</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Full name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 pl-11 rounded-xl border-border/30 bg-secondary/50 focus:border-primary/50"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 pl-11 rounded-xl border-border/30 bg-secondary/50 focus:border-primary/50"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pl-11 rounded-xl border-border/30 bg-secondary/50 focus:border-primary/50"
                    minLength={8}
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">Minimum 8 characters</p>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className={cn(
                  "w-full h-12 rounded-xl font-medium",
                  "gold-gradient text-primary-foreground",
                  "shadow-[0_4px_20px_rgba(212,175,55,0.25)]",
                  "hover:shadow-[0_6px_30px_rgba(212,175,55,0.35)]",
                  "transition-all duration-300",
                  "disabled:opacity-50"
                )}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 animate-pulse" />
                    Creating account...
                  </div>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By signing up, you agree to our{" "}
                <Link href="#" className="text-primary hover:underline">Terms</Link>
                {" "}and{" "}
                <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
              </p>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/30" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* Social buttons */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-12 rounded-xl border-border/30 bg-secondary/30 hover:bg-secondary/50 hover:border-primary/30"
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              <Button 
                variant="outline" 
                className="h-12 rounded-xl border-border/30 bg-secondary/30 hover:bg-secondary/50 hover:border-primary/30"
              >
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </Button>
            </div>
          </div>

          {/* Sign in link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
