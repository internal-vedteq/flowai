"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="relative z-50">
      <nav
        className={cn(
          "mx-auto flex items-center justify-between gap-4",
          "rounded-full border border-border/50 bg-card/60 px-5 py-3 backdrop-blur-xl",
          "shadow-[0_4px_30px_rgba(0,0,0,0.3)]",
          "transition-all duration-300"
        )}
        aria-label="Primary"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md transition-all group-hover:blur-lg" />
            <div className="relative grid h-9 w-9 place-items-center rounded-lg gold-gradient text-primary-foreground text-sm font-bold shadow-lg">
              F
            </div>
          </div>
          <span className="font-serif text-xl font-semibold tracking-tight">FlowAI</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 text-sm md:flex">
          {["Features", "How it Works", "Pricing"].map((item) => (
            <li key={item}>
              <Link 
                href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className="relative text-muted-foreground transition-colors duration-300 hover:text-foreground group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            Sign In
          </Link>
          <Button
            asChild
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-medium",
              "gold-gradient text-primary-foreground",
              "shadow-[0_4px_20px_rgba(212,175,55,0.25)]",
              "hover:shadow-[0_6px_30px_rgba(212,175,55,0.35)]",
              "transition-all duration-300 hover:scale-[1.02]"
            )}
          >
            <Link href="/signup" aria-label="Start your journey with FlowAI">
              <span>Get Started</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-border/50 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border/50 bg-card/95 p-6 backdrop-blur-xl md:hidden">
          <ul className="space-y-4">
            {["Features", "How it Works", "Pricing"].map((item) => (
              <li key={item}>
                <Link 
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  className="block text-lg text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/login"
              className="text-center text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign In
            </Link>
            <Button asChild className="rounded-full gold-gradient text-primary-foreground">
              <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
