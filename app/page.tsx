"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Upload,
  Search,
  Zap,
  Shield,
  Code,
  Database,
  Palette,
  Brain,
  Globe,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import LiquidGlassScene from "@/components/liquid-glass-scene"

// Enhanced floating elements with more variety
const floatingElements = [
  { name: "React", icon: Code, delay: 0, color: "from-blue-400/20 to-cyan-400/20" },
  { name: "Python", icon: Database, delay: 0.5, color: "from-green-400/20 to-emerald-400/20" },
  { name: "Design", icon: Palette, delay: 1, color: "from-pink-400/20 to-rose-400/20" },
  { name: "AI/ML", icon: Brain, delay: 1.5, color: "from-purple-400/20 to-violet-400/20" },
  { name: "Marketing", icon: Globe, delay: 2, color: "from-orange-400/20 to-amber-400/20" },
  { name: "Product", icon: Rocket, delay: 2.5, color: "from-indigo-400/20 to-blue-400/20" },
]

// Particle system for background
function ParticleSystem() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 15,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-purple-400 rounded-full animate-particle opacity-20"
          style={{
            left: `${particle.x}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function FloatingElement({ element, index }: { element: (typeof floatingElements)[0]; index: number }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const Icon = element.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: element.delay, duration: 0.8 }}
      className={`absolute glass rounded-2xl px-6 py-3 flex items-center gap-3 text-sm font-medium text-white/60 shadow-2xl animate-float opacity-20`}
      style={{
        left: `${15 + ((index * 20) % 70)}%`,
        top: `${20 + ((index * 25) % 60)}%`,
        animationDelay: `${element.delay}s`,
        animationDuration: `${4 + index * 0.3}s`,
      }}
    >
      <div className={`p-2 rounded-lg bg-gradient-to-r ${element.color}`}>
        <Icon className="h-4 w-4 text-white/40" />
      </div>
      {element.name}
    </motion.div>
  )
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const { scrollY: motionScrollY } = useScroll()
  const y1 = useTransform(motionScrollY, [0, 300], [0, -50])
  const y2 = useTransform(motionScrollY, [0, 300], [0, -100])

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <LiquidGlassScene />

      {/* Modern Centered Glassmorphism Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300"
      >
        <div className="glass-nav rounded-full px-8 py-4 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-8">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center">
              <h1 className="text-xl font-bold careerfit-logo" data-text="CareerFit">
                CareerFit
              </h1>
            </motion.div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="liquid-glass-button rounded-full px-6 py-2 hover:scale-105 transition-all duration-300 hover:bg-white/10 text-white/90 hover:text-white"
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button className="liquid-glass-button rounded-full px-6 py-2 hover:scale-105 transition-all duration-300 bg-gradient-to-r from-purple-600/80 to-cyan-600/80 hover:from-purple-600 hover:to-cyan-600 border border-white/20 text-white shadow-lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Particle System */}
        <ParticleSystem />

        {mounted && (
          <div className="absolute inset-0 pointer-events-none opacity-30">
            {floatingElements.map((element, index) => (
              <FloatingElement key={element.name} element={element} index={index} />
            ))}
          </div>
        )}

        <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </motion.div>

        <div className="relative max-w-6xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              className="text-6xl sm:text-7xl lg:text-9xl font-bold mb-8 leading-tight liquid-glass-text"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              Find roles you <span className="liquid-glass-gradient">fit.</span>
              <br />
              <span className="liquid-glass-gradient">See gaps.</span>{" "}
              <span className="liquid-glass-gradient">Fix fast.</span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed liquid-glass-text opacity-90"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Upload your resume and instantly get top-matching job recommendations. Paste a job posting and get
              AI-powered improvement suggestions.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="text-lg px-12 py-8 liquid-glass-button bg-gradient-to-r from-purple-600/90 to-cyan-600/90 hover:from-purple-600 hover:to-cyan-600 hover:scale-105 transition-all duration-300 shadow-2xl border border-white/20 backdrop-blur-sm group rounded-2xl"
                >
                  <Upload className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                  Upload Resume
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-12 py-8 liquid-glass-button border-2 border-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 shadow-2xl group text-white bg-white/5 backdrop-blur-xl rounded-2xl"
                >
                  <Search className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                  Paste Job Link
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          style={{ y: y2 }}
          className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-cyan-900/10 blur-3xl opacity-50"
        />

        <div className="max-w-6xl mx-auto relative">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-5xl sm:text-6xl font-bold mb-6 liquid-glass-gradient">
                AI-Powered Career Intelligence
              </h2>
              <p className="text-xl sm:text-2xl max-w-4xl mx-auto leading-relaxed liquid-glass-text opacity-90">
                Advanced algorithms analyze your skills and match you with perfect opportunities
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Instant Matching",
                description:
                  "Our AI analyzes your resume and matches you with relevant jobs in seconds, not hours of manual searching.",
                color: "from-yellow-400/30 to-orange-400/30",
              },
              {
                icon: Target,
                title: "Smart Improvements",
                description:
                  "Get specific, actionable suggestions to improve your resume for any job posting with ATS-optimized recommendations.",
                color: "from-green-400/30 to-emerald-400/30",
              },
              {
                icon: Shield,
                title: "Privacy First",
                description:
                  "Your data is encrypted and secure. Delete your resume anytime with one click. We never share your information.",
                color: "from-blue-400/30 to-cyan-400/30",
              },
            ].map((feature, index) => (
              <AnimatedSection key={feature.title}>
                <motion.div whileHover={{ y: -10, rotateY: 5 }} transition={{ duration: 0.3 }} className="card-3d">
                  <Card className="border-0 liquid-glass-card shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 group h-full backdrop-blur-xl bg-white/2 border border-white/5 opacity-80 hover:opacity-100">
                    <CardContent className="p-8 text-center">
                      <motion.div
                        className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg backdrop-blur-sm border border-white/10`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <feature.icon className="h-10 w-10 text-white/70" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-6 liquid-glass-text">{feature.title}</h3>
                      <p className="leading-relaxed text-lg liquid-glass-text opacity-60">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-5xl sm:text-6xl font-bold mb-6 liquid-glass-gradient">How CareerFit Works</h2>
              <p className="text-xl sm:text-2xl max-w-4xl mx-auto leading-relaxed liquid-glass-text opacity-90">
                Three simple steps to accelerate your job search
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                step: "1",
                title: "Upload Resume",
                description:
                  "Drag and drop your resume (PDF or DOCX). Our AI extracts your skills, experience, and creates your professional profile.",
                icon: Upload,
              },
              {
                step: "2",
                title: "Get Matches",
                description:
                  "Receive personalized job recommendations with match scores. See exactly why each role fits your background.",
                icon: TrendingUp,
              },
              {
                step: "3",
                title: "Improve & Apply",
                description:
                  "Get AI-powered suggestions to tailor your resume for specific jobs. Apply with confidence knowing you're a great fit.",
                icon: Sparkles,
              },
            ].map((step, index) => (
              <AnimatedSection key={step.step}>
                <motion.div className="text-center group" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                  <motion.div
                    className="w-24 h-24 liquid-glass-button bg-gradient-to-br from-purple-600/90 to-cyan-600/90 rounded-2xl flex items-center justify-center mx-auto mb-8 text-white text-3xl font-bold shadow-2xl backdrop-blur-sm border border-white/20"
                    whileHover={{ rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step.step}
                  </motion.div>
                  <step.icon className="h-8 w-8 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-2xl sm:text-3xl font-bold mb-6 liquid-glass-text">{step.title}</h3>
                  <p className="leading-relaxed text-lg liquid-glass-text opacity-80">{step.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 via-cyan-900/50 to-purple-900/50 animate-gradient opacity-60" />
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5" />

        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-5xl sm:text-7xl font-bold mb-8 liquid-glass-gradient"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Ready to Find Your Perfect Role?
            </motion.h2>
            <p className="text-xl sm:text-2xl mb-12 leading-relaxed liquid-glass-text opacity-90">
              Join thousands of professionals who've accelerated their job search with CareerFit
            </p>
            <Link href="/dashboard">
              <Button
                size="lg"
                className="text-lg px-16 py-10 liquid-glass-button bg-gradient-to-r from-purple-600/90 to-cyan-600/90 hover:from-purple-600 hover:to-cyan-600 hover:scale-105 transition-all duration-300 shadow-2xl border border-white/20 backdrop-blur-sm group rounded-2xl"
              >
                Get Started Free
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10 liquid-glass-card backdrop-blur-xl bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 liquid-glass-gradient">CareerFit</h3>
              <p className="leading-relaxed liquid-glass-text opacity-80">
                AI-powered job matching and resume optimization platform.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-lg liquid-glass-text">Product</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/dashboard" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-lg liquid-glass-text">Company</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-lg liquid-glass-text">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="liquid-glass-text opacity-70 hover:opacity-100 transition-opacity">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="liquid-glass-text opacity-60">&copy; 2024 CareerFit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
