"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  FileText,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Target,
  Eye,
  Download,
  RefreshCw,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useSession } from "next-auth/react"

interface ResumeAnalysis {
  overallScore: number
  scores: {
    content: number
    formatting: number
    keywords: number
    ats: number
  }
  strengths: string[]
  improvements: {
    category: string
    priority: "high" | "medium" | "low"
    suggestion: string
    example?: string
  }[]
  missingKeywords: string[]
  atsIssues: string[]
  suggestions: {
    section: string
    current: string
    improved: string
    reason: string
  }[]
}

export default function ResumeImprovePage() {
  const { data: session } = useSession()
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [improvedContent, setImprovedContent] = useState("")
  const [activeTab, setActiveTab] = useState("analysis")

  useEffect(() => {
    // Check if user has uploaded a resume
    checkResumeStatus()
  }, [])

  const checkResumeStatus = async () => {
    try {
      const response = await fetch("/api/resume/status")
      const data = await response.json()

      if (data.hasResume) {
        // Auto-analyze if resume exists
        analyzeResume()
      }
    } catch (error) {
      console.error("Failed to check resume status:", error)
    }
  }

  const analyzeResume = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/resume/analyze", {
        method: "POST",
      })
      const data = await response.json()
      setAnalysis(data.analysis)
    } catch (error) {
      console.error("Failed to analyze resume:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateImprovedResume = async () => {
    if (!analysis) return

    setLoading(true)
    try {
      const response = await fetch("/api/resume/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ improvements: analysis.improvements }),
      })
      const data = await response.json()
      setImprovedContent(data.improvedResume)
      setActiveTab("improved")
    } catch (error) {
      console.error("Failed to generate improved resume:", error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBackground = (score: number) => {
    if (score >= 80) return "bg-green-100"
    if (score >= 60) return "bg-yellow-100"
    return "bg-red-100"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  if (loading && !analysis) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                CareerFit
              </h1>
              <div></div>
            </div>
          </div>
        </nav>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Analyzing your resume with AI...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                CareerFit
              </h1>
              <div></div>
            </div>
          </div>
        </nav>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Resume Found</h3>
              <p className="text-gray-600 mb-4">Upload your resume first to get improvement suggestions</p>
              <Button asChild>
                <Link href="/dashboard">Upload Resume</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              CareerFit
            </h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Resume Improvement</h1>
          <p className="text-gray-600">AI-powered analysis and suggestions to optimize your resume</p>
        </div>

        {/* Overall Score */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Overall Resume Score</h2>
                <p className="text-gray-600">Based on content, formatting, keywords, and ATS compatibility</p>
              </div>
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                  {analysis.overallScore}
                </div>
                <div className="text-sm text-gray-500">out of 100</div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div
                  className={`w-16 h-16 rounded-full ${getScoreBackground(analysis.scores.content)} flex items-center justify-center mx-auto mb-2`}
                >
                  <span className={`text-xl font-bold ${getScoreColor(analysis.scores.content)}`}>
                    {analysis.scores.content}
                  </span>
                </div>
                <p className="font-medium">Content</p>
                <p className="text-sm text-gray-500">Quality & relevance</p>
              </div>
              <div className="text-center">
                <div
                  className={`w-16 h-16 rounded-full ${getScoreBackground(analysis.scores.formatting)} flex items-center justify-center mx-auto mb-2`}
                >
                  <span className={`text-xl font-bold ${getScoreColor(analysis.scores.formatting)}`}>
                    {analysis.scores.formatting}
                  </span>
                </div>
                <p className="font-medium">Formatting</p>
                <p className="text-sm text-gray-500">Structure & layout</p>
              </div>
              <div className="text-center">
                <div
                  className={`w-16 h-16 rounded-full ${getScoreBackground(analysis.scores.keywords)} flex items-center justify-center mx-auto mb-2`}
                >
                  <span className={`text-xl font-bold ${getScoreColor(analysis.scores.keywords)}`}>
                    {analysis.scores.keywords}
                  </span>
                </div>
                <p className="font-medium">Keywords</p>
                <p className="text-sm text-gray-500">Industry relevance</p>
              </div>
              <div className="text-center">
                <div
                  className={`w-16 h-16 rounded-full ${getScoreBackground(analysis.scores.ats)} flex items-center justify-center mx-auto mb-2`}
                >
                  <span className={`text-xl font-bold ${getScoreColor(analysis.scores.ats)}`}>
                    {analysis.scores.ats}
                  </span>
                </div>
                <p className="font-medium">ATS Score</p>
                <p className="text-sm text-gray-500">System compatibility</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="improvements">Improvements</TabsTrigger>
            <TabsTrigger value="keywords">Keywords</TabsTrigger>
            <TabsTrigger value="improved">AI Rewrite</TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="h-5 w-5" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* ATS Issues */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="h-5 w-5" />
                    ATS Compatibility Issues
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.atsIssues.map((issue, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="improvements" className="space-y-6">
            <div className="space-y-4">
              {analysis.improvements.map((improvement, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Lightbulb className="h-5 w-5 text-yellow-600" />
                        <h3 className="font-semibold">{improvement.category}</h3>
                      </div>
                      <Badge className={getPriorityColor(improvement.priority)}>{improvement.priority} priority</Badge>
                    </div>
                    <p className="text-gray-700 mb-3">{improvement.suggestion}</p>
                    {improvement.example && (
                      <div className="bg-blue-50 p-3 rounded-md">
                        <p className="text-sm font-medium text-blue-800 mb-1">Example:</p>
                        <p className="text-sm text-blue-700">{improvement.example}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="keywords" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Missing Keywords
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  These keywords are commonly found in job postings for your field but missing from your resume:
                </p>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords.map((keyword, index) => (
                    <Badge key={index} variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Keyword Optimization Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Include keywords naturally in your experience descriptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Use both acronyms and full terms (e.g., "AI" and "Artificial Intelligence")
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Match keywords from job descriptions you're targeting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="improved" className="space-y-6">
            {!improvedContent ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">AI Resume Rewrite</h3>
                  <p className="text-gray-600 mb-4">
                    Let our AI rewrite your resume with all the improvement suggestions applied
                  </p>
                  <Button onClick={generateImprovedResume} disabled={loading}>
                    {loading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Generate Improved Resume
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Eye className="h-5 w-5" />
                        Improved Resume
                      </span>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={improvedContent}
                      onChange={(e) => setImprovedContent(e.target.value)}
                      className="min-h-[500px] font-mono text-sm"
                      placeholder="Your improved resume will appear here..."
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>What We Improved</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysis.suggestions.map((suggestion, index) => (
                        <div key={index} className="border-l-4 border-blue-500 pl-4">
                          <h4 className="font-medium text-blue-700">{suggestion.section}</h4>
                          <p className="text-sm text-gray-600 mb-2">{suggestion.reason}</p>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="font-medium text-red-700 mb-1">Before:</p>
                              <p className="text-gray-600 bg-red-50 p-2 rounded">{suggestion.current}</p>
                            </div>
                            <div>
                              <p className="font-medium text-green-700 mb-1">After:</p>
                              <p className="text-gray-600 bg-green-50 p-2 rounded">{suggestion.improved}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
