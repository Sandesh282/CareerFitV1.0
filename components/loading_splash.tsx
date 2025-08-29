// components/loading-splash.tsx
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, FileText, Brain, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoadingSplashProps {
  fileName: string
  onComplete: () => void
}

const loadingSteps = [
  { icon: FileText, text: "Uploading your resume", duration: 2000 },
  { icon: Brain, text: "Parsing document content", duration: 2500 },
  { icon: Sparkles, text: "AI analyzing skills & experience", duration: 3000 },
  { icon: CheckCircle, text: "Generating job recommendations", duration: 2000 }
]

export function LoadingSplash({ fileName, onComplete }: LoadingSplashProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const router = useRouter()

  useEffect(() => {
    let progressInterval: NodeJS.Timeout
    let stepTimeout: NodeJS.Timeout

    const startProgress = () => {
      const totalDuration = loadingSteps.reduce((acc, step) => acc + step.duration, 0)
      let elapsed = 0
      
      progressInterval = setInterval(() => {
        elapsed += 50
        const newProgress = Math.min((elapsed / totalDuration) * 100, 100)
        setProgress(newProgress)
        
        if (newProgress >= 100) {
          clearInterval(progressInterval)
          setIsComplete(true)
          setTimeout(() => {
            onComplete()
          }, 1000)
        }
      }, 50)

      // Handle step transitions
      let stepElapsed = 0
      const nextStep = () => {
        if (currentStep < loadingSteps.length - 1) {
          stepElapsed += loadingSteps[currentStep].duration
          setCurrentStep(prev => prev + 1)
          stepTimeout = setTimeout(nextStep, loadingSteps[currentStep + 1]?.duration || 0)
        }
      }
      
      stepTimeout = setTimeout(nextStep, loadingSteps[0].duration)
    }

    startProgress()

    return () => {
      clearInterval(progressInterval)
      clearTimeout(stepTimeout)
    }
  }, [currentStep, onComplete])

  const CurrentIcon = loadingSteps[currentStep]?.icon || FileText

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="morph-shape opacity-20"></div>
        <div className="morph-shape opacity-15"></div>
        <div className="morph-shape opacity-10"></div>
        <div className="morph-shape opacity-25"></div>
      </div>

      <Card className="relative z-10 w-full max-w-md liquid-glass-card border-0 p-8">
        <div className="text-center space-y-8">
          {/* CareerFit Logo */}
          <div className="careerfit-logo text-2xl font-bold" data-text="CareerFit">
            CareerFit
          </div>

          {/* Animated Icon */}
          <div className="relative">
            <div className={cn(
              "w-24 h-24 mx-auto rounded-full flex items-center justify-center transition-all duration-500",
              "bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl",
              "border border-purple-400/30",
              isComplete && "animate-neon-pulse"
            )}>
              <CurrentIcon className={cn(
                "w-12 h-12 transition-all duration-300",
                isComplete ? "text-green-400" : "text-purple-400 animate-float"
              )} />
            </div>
            
            {/* Floating particles around icon */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-purple-400 rounded-full opacity-40 animate-particle"
                  style={{
                    left: `${20 + (i * 10)}%`,
                    animationDelay: `${i * 0.5}s`,
                    animationDuration: `${3 + (i * 0.5)}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Status Text */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold liquid-glass-text">
              {isComplete ? "Analysis Complete!" : loadingSteps[currentStep]?.text}
            </h2>
            
            <p className="text-sm text-gray-400">
              Processing <span className="font-medium text-purple-300">{fileName}</span>
            </p>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress 
                value={progress} 
                className="h-3 bg-slate-800/50 border border-purple-400/20"
              />
              <p className="text-xs text-gray-500">
                {Math.round(progress)}% complete
              </p>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center space-x-2">
            {loadingSteps.map((step, index) => {
              const StepIcon = step.icon
              return (
                <div
                  key={index}
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                    index < currentStep
                      ? "bg-green-500/20 text-green-400"
                      : index === currentStep
                      ? "bg-purple-500/20 text-purple-400 animate-pulse"
                      : "bg-slate-700/50 text-slate-500"
                  )}
                >
                  <StepIcon className="w-4 h-4" />
                </div>
              )
            })}
          </div>

          {isComplete && (
            <div className="animate-fade-up">
              <p className="text-green-400 text-sm font-medium">
                Redirecting to your results...
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}