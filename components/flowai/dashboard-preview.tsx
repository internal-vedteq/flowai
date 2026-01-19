"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Plus, Check, DollarSign, Search, Timer, Hourglass, FolderKanban, CheckCircle2, CircleDollarSign, Type as type, type LucideIcon, Sparkles } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

type ProjectStatus = "ongoing" | "pending" | "completed"
type Project = {
  id: number
  name: string
  status: ProjectStatus
  paid: boolean
}

const initialProjects: Project[] = [
  { id: 1, name: "Enterprise Dashboard", status: "ongoing", paid: false },
  { id: 2, name: "Mobile App Redesign", status: "pending", paid: false },
  { id: 3, name: "Client Onboarding Flow", status: "completed", paid: true },
]

export function DashboardPreview() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [newName, setNewName] = useState("")
  const { toast } = useToast()

  const filtered = useMemo(
    () => projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    [projects, query],
  )

  const stats = useMemo(() => {
    const total = projects.length
    const ongoing = projects.filter((p) => p.status === "ongoing").length
    const pending = projects.filter((p) => p.status === "pending").length
    const completed = projects.filter((p) => p.status === "completed").length
    const paid = projects.filter((p) => p.paid).length
    return { total, ongoing, pending, completed, paid }
  }, [projects])

  function addProject() {
    if (!newName.trim()) return
    setProjects((prev) => [{ id: Date.now(), name: newName.trim(), status: "ongoing", paid: false }, ...prev])
    setNewName("")
    setOpen(false)
    toast({ title: "Project created", description: "Your new project is ready to go." })
  }

  function toggleStatus(id: number) {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p
        const order: ProjectStatus[] = ["pending", "ongoing", "completed"]
        const idx = order.indexOf(p.status)
        const next = order[(idx + 1) % order.length]
        return { ...p, status: next }
      }),
    )
  }

  function togglePaid(id: number) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, paid: !p.paid } : p)))
  }

  return (
    <section className="relative mt-8 animate-fade-up" style={{ animationDelay: "0.5s" }}>
      {/* Glow effect behind the card */}
      <div 
        aria-hidden 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-[80%] rounded-3xl opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(ellipse, oklch(0.85 0.12 85 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className={cn(
        "relative mx-auto max-w-5xl overflow-hidden rounded-2xl",
        "glass-card",
        "shadow-[0_20px_80px_rgba(0,0,0,0.4)]",
        "border border-border/30"
      )}>
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border/30 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-sm" />
              <div className="relative grid h-8 w-8 place-items-center rounded-lg gold-gradient text-primary-foreground text-xs font-bold">
                F
              </div>
            </div>
            <span className="font-serif text-lg font-semibold">FlowAI</span>
          </div>

          <div className="hidden flex-1 max-w-sm items-center gap-2 rounded-xl border border-border/30 bg-secondary/50 px-4 py-2 text-sm sm:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="h-6 border-0 bg-transparent p-0 text-sm placeholder:text-muted-foreground/60 focus-visible:ring-0"
            />
          </div>

          <div className="flex items-center gap-3">
            <Button 
              size="sm" 
              className="rounded-xl gold-gradient text-primary-foreground shadow-lg hover:shadow-primary/20" 
              onClick={() => setOpen(true)}
            >
              <Plus className="mr-1.5 h-4 w-4" /> New Project
            </Button>
            <div className="h-9 w-9 rounded-xl bg-secondary grid place-items-center">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          <StatCard
            title="Ongoing"
            value={String(stats.ongoing)}
            icon={Timer}
            accentColor="oklch(0.85 0.15 85)"
          />
          <StatCard
            title="Pending"
            value={String(stats.pending)}
            icon={Hourglass}
            accentColor="oklch(0.7 0.1 200)"
          />
          <StatCard
            title="Total Projects"
            value={String(stats.total)}
            icon={FolderKanban}
            accentColor="oklch(0.75 0.1 280)"
          />
          <StatCard
            title="Completed"
            value={String(stats.completed)}
            icon={CheckCircle2}
            accentColor="oklch(0.7 0.15 150)"
          />
          <StatCard
            title="Paid"
            value={String(stats.paid)}
            icon={CircleDollarSign}
            accentColor="oklch(0.85 0.12 85)"
          />


        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md glass-card border-border/30">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">Create New Project</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <Input 
              value={newName} 
              onChange={(e) => setNewName(e.target.value)} 
              placeholder="Enter project name" 
              className="rounded-xl border-border/30 bg-secondary/50 focus:border-primary/50"
              autoFocus 
            />
            <p className="text-xs text-muted-foreground">
              Projects start as &quot;ongoing&quot;. You can update the status from the dashboard.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} className="rounded-xl border-border/50">
              Cancel
            </Button>
            <Button onClick={addProject} className="rounded-xl gold-gradient text-primary-foreground">
              <Plus className="mr-1.5 h-4 w-4" /> Create Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function StatCard({
  title,
  value,
  icon: Icon,
  accentColor,
}: {
  title: string
  value: string
  icon: LucideIcon
  accentColor: string
}) {
  return (
    <div className="group rounded-xl border border-border/30 bg-card/50 p-4 transition-all duration-300 hover:bg-card hover:border-primary/20 hover-lift">
      <div className="mb-3 flex items-center gap-3">
        <div 
          className="grid h-10 w-10 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{ 
            background: `linear-gradient(135deg, ${accentColor} 0%, color-mix(in oklch, ${accentColor} 70%, transparent) 100%)`,
            boxShadow: `0 4px 20px color-mix(in oklch, ${accentColor} 30%, transparent)`
          }}
        >
          <Icon className="h-5 w-5 text-background" />
        </div>
        <span className="text-sm text-muted-foreground">{title}</span>
      </div>
      <div className="text-3xl font-semibold font-serif">{value}</div>
    </div>
  )
}
