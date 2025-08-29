// app/dashboard/resume-analysis/page.tsx
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Star,
  ExternalLink,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Target,
  Lightbulb
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ResumeData {
  contact: {
    name: string
    email: string
    phone: string
    location?: string
    linkedin?: string
  }
  experience: Array<{
    title: string
    company: string
    duration: string
    description: string
  }>
  education: Array<{
    degree: string
    school: string
    year: string
  }>
  skills: string[]
}

interface JobRecommendation {
  id: string
  title: string
  company: string
  location: string
  matchScore: number
  salary: string
  requirements: string[]
  description: string
  url?: string
}

interface JobAnalysis {
  matchScore: number
  improvements: Array<{
    category: string
    priority: "high" | "medium" | "low"
    suggestion: string
    impact: string
  }>
  missingSkills: string[]
  recommendations: string[]
}

const mockResumeData: ResumeData = {
  contact: {
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/johndoe"
  },
  experience: [
    {
      title: "Senior Software Engineer",
      company: "TechCorp",
      duration: "2021-Present",
      description: "Developed and maintained React applications serving 100K+ users"
    },
    {
      title: "Software Engineer",
      company: "StartupXYZ",
      duration: "2019-2021",
      description: "Built responsive web applications using React, TypeScript, and Node.js"
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Technology",
      year: "2019"
    }
  ],
  skills: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"]
}

const mockJobRecommendations: JobRecommendation[] = [
  {
    id: "1",
    title: "Senior Full Stack Developer",
    company: "Meta",
    location: "Menlo Park, CA",
    matchScore: 92,
    salary: "$180K - $250K",
    requirements: ["React", "TypeScript", "Node.js", "GraphQL"],
    description: "Lead development of user-facing features for Facebook's core platform...",
    url: "https://careers.meta.com/jobs/123"
  },
  {
    id: "2",
    title: "Software Engineer - Frontend",
    company: "Google",
    location: "Mountain View, CA",
    matchScore: 88,
    salary: "$160K - $220K",
    requirements: ["JavaScript", "React", "Angular", "TypeScript"],
    description: "Build and maintain Google's search interface used by billions...",
    url: "https://careers.google.com/jobs/456"
  },
  {
    id: "3",
    title: "Full Stack Engineer",
    company: "Stripe",
    location: "San Francisco, CA",
    matchScore: 85,
    salary: "$170K - $240K",
    requirements: ["React", "Python", "PostgreSQL", "AWS"],
    description: "Help build the economic infrastructure for the internet...",
    url: "https://stripe.com/jobs/789"
  }
]

export default function ParsedResumePage() {
  const [resumeData, setResumeData] = useState<ResumeData>(mockResumeData)
  const [jobRecommendations, setJobRecommendations] = useState<JobRecommendation[]>(mockJobRecommendations)
  const [jobUrl, setJobUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null)

  const analyzeJobFit = async () => {
    if (!jobUrl.trim()) return

    setIsAnalyzing(true)
    try {
      // Simulate API call to analyze job fit
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock analysis result
      setAnalysis({
        matchScore: 78,
        improvements: [
          {
            category: "Technical Skills",
            priority: "high",
            suggestion: "Add GraphQL experience to your skillset",
            impact: "Would increase your match score by 15%"
          },
          {
            category: "Experience",
            priority: "medium",
            suggestion: "Highlight your team leadership experience",
            impact: "Better alignment with senior role requirements"
          },
          {
            category: "Certifications",
            priority: "low",
            suggestion: "Consider getting AWS Solutions Architect certification",
            impact: "Would demonstrate cloud expertise"
          }
        ],
        missingSkills: ["GraphQL", "Kubernetes", "Terraform"],
        recommendations: [
          "Take a GraphQL course on Coursera or Udemy",
          "Build a side project showcasing GraphQL implementation",
          "Update your resume to emphasize leadership experiences",
          "Create a portfolio demonstrating full-stack capabilities"
        ]
      })
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-400"
    if (score >= 75) return "text-blue-400"
    if (score >= 60) return "text-yellow-400"
    return "text-red-400"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/30"
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low": return "bg-green-500/20 text-green-400 border-green-500/30"
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-6">
      {/* Animated background */}
      <div className="abstract-morph">
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
        <div className="morph-shape"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold liquid-glass-text mb-2">Resume Analysis Complete</h1>
          <p className="text-gray-400">Your profile is ready. Here are your job matches and improvement suggestions.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Resume Details */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Info */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <User className="w-5 h-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-purple-400" />
                  <span className="liquid-glass-text">{resumeData.contact.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-purple-400" />
                  <span className="liquid-glass-text">{resumeData.contact.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-purple-400" />
                  <span className="liquid-glass-text">{resumeData.contact.phone}</span>
                </div>
                {resumeData.contact.location && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span className="liquid-glass-text">{resumeData.contact.location}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <Star className="w-5 h-5" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-purple-500/20 text-purple-300 border-purple-400/30"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <Briefcase className="w-5 h-5" />
                  Experience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {resumeData.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-purple-400/30 pl-4">
                    <h4 className="font-semibold liquid-glass-text">{exp.title}</h4>
                    <p className="text-purple-300 text-sm">{exp.company} • {exp.duration}</p>
                    <p className="text-gray-400 text-sm mt-1">{exp.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <GraduationCap className="w-5 h-5" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {resumeData.education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-semibold liquid-glass-text">{edu.degree}</h4>
                    <p className="text-purple-300 text-sm">{edu.school} • {edu.year}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Job Recommendations & Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Recommendations */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <Target className="w-5 h-5" />
                  Recommended Jobs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {jobRecommendations.map((job) => (
                    <Card key={job.id} className="liquid-glass-card border-purple-400/20">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold liquid-glass-text">{job.title}</h3>
                            <p className="text-purple-300 text-sm">{job.company} • {job.location}</p>
                            <p className="text-green-400 text-sm font-medium">{job.salary}</p>
                          </div>
                          <div className="text-right">
                            <div className={cn("text-lg font-bold", getMatchScoreColor(job.matchScore))}>
                              {job.matchScore}%
                            </div>
                            <p className="text-xs text-gray-500">match</p>
                          </div>
                        </div>
                        
                        <p className="text-gray-400 text-sm mb-3">{job.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {job.requirements.slice(0, 4).map((req, index) => (
                            <Badge 
                              key={index} 
                              variant="outline" 
                              className="text-xs border-purple-400/30 text-purple-300"
                            >
                              {req}
                            </Badge>
                          ))}
                          {job.requirements.length > 4 && (
                            <Badge variant="outline" className="text-xs border-purple-400/30 text-purple-300">
                              +{job.requirements.length - 4} more
                            </Badge>
                          )}
                        </div>

                        {job.url && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="liquid-glass-button border-purple-400/30"
                            onClick={() => window.open(job.url, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Job
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Job Analysis Section */}
            <Card className="liquid-glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 liquid-glass-text">
                  <Lightbulb className="w-5 h-5" />
                  Job Fit Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label htmlFor="job-url" className="liquid-glass-text">
                    Analyze a Specific Job (Paste LinkedIn/Indeed URL)
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="job-url"
                      placeholder="https://linkedin.com/jobs/123456789"
                      value={jobUrl}
                      onChange={(e) => setJobUrl(e.target.value)}
                      className="bg-slate-800/50 border-purple-400/30 liquid-glass-text"
                    />
                    <Button 
                      onClick={analyzeJobFit}
                      disabled={isAnalyzing || !jobUrl.trim()}
                      className="liquid-glass-button bg-gradient-to-r from-purple-500 to-blue-500"
                    >
                      {isAnalyzing ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {analysis && (
                  <div className="space-y-4 mt-6">
                    <Separator className="bg-purple-400/20" />
                    
                    {/* Match Score */}
                    <div className="text-center p-4 liquid-glass-card border-purple-400/20">
                      <div className={cn("text-3xl font-bold mb-2", getMatchScoreColor(analysis.matchScore))}>
                        {analysis.matchScore}% Match
                      </div>
                      <Progress value={analysis.matchScore} className="h-3 bg-slate-800/50" />
                    </div>

                    {/* Improvements */}
                    <div>
                      <h4 className="font-semibold liquid-glass-text mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Recommended Improvements
                      </h4>
                      <div className="space-y-3">
                        {analysis.improvements.map((improvement, index) => (
                          <Card key={index} className="liquid-glass-card border-purple-400/20 p-4">
                            <div className="flex items-start gap-3">
                              <Badge className={cn("text-xs", getPriorityColor(improvement.priority))}>
                                {improvement.priority}
                              </Badge>
                              <div className="flex-1">
                                <h5 className="font-medium liquid-glass-text">{improvement.category}</h5>
                                <p className="text-sm text-gray-400 mt-1">{improvement.suggestion}</p>
                                <p className="text-xs text-purple-300 mt-1">{improvement.impact}</p>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Missing Skills */}
                    <div>
                      <h4 className="font-semibold liquid-glass-text mb-3">Skills to Develop</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingSkills.map((skill, index) => (
                          <Badge 
                            key={index} 
                            variant="outline" 
                            className="border-red-400/30 text-red-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Items */}
                    <div>
                      <h4 className="font-semibold liquid-glass-text mb-3">Action Items</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-400">{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}