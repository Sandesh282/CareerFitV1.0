// app/api/jobs/analyze/route.ts
import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"

const jobAnalysisSchema = z.object({
  matchScore: z.number().min(0).max(100),
  jobTitle: z.string(),
  company: z.string(),
  requirements: z.array(z.string()),
  improvements: z.array(
    z.object({
      category: z.string(),
      priority: z.enum(["high", "medium", "low"]),
      suggestion: z.string(),
      impact: z.string(),
    })
  ),
  missingSkills: z.array(z.string()),
  recommendations: z.array(z.string()),
  salaryRange: z.string().optional(),
  strengthsMatch: z.array(z.string()),
  nextSteps: z.array(z.string()),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { jobUrl, resumeText } = await request.json()

    if (!jobUrl || !resumeText) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In a real implementation, you would:
    // 1. Scrape the job posting from the URL
    // 2. Extract job requirements, description, etc.
    // For now, we'll simulate this with mock data based on the URL

    const mockJobData = extractJobDataFromUrl(jobUrl)

    const result = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: jobAnalysisSchema,
      prompt: `Analyze how well this resume matches the following job posting:

RESUME:
${resumeText}

JOB POSTING:
Title: ${mockJobData.title}
Company: ${mockJobData.company}
Requirements: ${mockJobData.requirements.join(", ")}
Description: ${mockJobData.description}

Provide:
1. Match score (0-100) based on skills, experience, and requirements alignment
2. Specific improvement suggestions with priority levels (high/medium/low)
3. Missing skills that would improve candidacy
4. Actionable recommendations for the candidate
5. Strengths that align well with the role
6. Concrete next steps to improve their application

Be specific and actionable in your suggestions.`,
    })

    return NextResponse.json({
      analysis: {
        ...result.object,
        jobUrl,
        analyzedAt: new Date().toISOString(),
      }
    })

  } catch (error) {
    console.error("Job analysis error:", error)
    
    // Fallback mock analysis
    const mockAnalysis = {
      matchScore: 78,
      jobTitle: "Senior Software Engineer",
      company: "TechCorp Inc.",
      requirements: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
      improvements: [
        {
          category: "Technical Skills",
          priority: "high" as const,
          suggestion: "Add GraphQL experience to your skillset through online courses or side projects",
          impact: "Would increase match score by 12-15% as GraphQL is a key requirement"
        },
        {
          category: "Cloud Experience",
          priority: "medium" as const,
          suggestion: "Highlight any AWS or cloud deployment experience more prominently",
          impact: "Shows scalability mindset and modern development practices"
        },
        {
          category: "Leadership",
          priority: "medium" as const,
          suggestion: "Quantify team collaboration and mentoring experiences",
          impact: "Senior roles often require mentoring junior developers"
        }
      ],
      missingSkills: ["GraphQL", "Kubernetes", "Terraform", "System Design"],
      recommendations: [
        "Complete a GraphQL tutorial and build a sample API",
        "Take AWS Certified Developer Associate exam",
        "Create a portfolio project demonstrating full-stack architecture",
        "Practice system design interviews for senior-level questions",
        "Update LinkedIn profile with recent project accomplishments"
      ],
      salaryRange: "$140K - $180K",
      strengthsMatch: [
        "Strong React and TypeScript experience aligns perfectly",
        "4+ years experience meets senior level requirements",
        "Full-stack background matches role requirements",
        "Previous startup experience shows adaptability"
      ],
      nextSteps: [
        "Apply within the next 2 weeks while position is active",
        "Customize cover letter highlighting GraphQL willingness to learn",
        "Prepare STAR method examples for behavioral questions",
        "Research company's tech stack and recent product launches",
        "Network with current employees on LinkedIn"
      ],
      analyzedAt: new Date().toISOString()
    }

    return NextResponse.json({ analysis: mockAnalysis })
  }
}

// Helper function to extract job data from URL (mock implementation)
function extractJobDataFromUrl(url: string) {
  // In a real implementation, this would scrape the actual job posting
  // For now, return mock data based on the URL pattern
  
  if (url.includes('linkedin.com')) {
    return {
      title: "Senior Software Engineer",
      company: "Meta",
      requirements: ["React", "TypeScript", "Node.js", "GraphQL", "Jest"],
      description: "We're looking for a Senior Software Engineer to join our platform team..."
    }
  } else if (url.includes('indeed.com')) {
    return {
      title: "Full Stack Developer",
      company: "Google",
      requirements: ["JavaScript", "Python", "React", "Docker", "Kubernetes"],
      description: "Join our team to build scalable web applications..."
    }
  } else {
    return {
      title: "Software Engineer",
      company: "Stripe",
      requirements: ["React", "Python", "PostgreSQL", "AWS", "API Design"],
      description: "Help us build the economic infrastructure for the internet..."
    }
  }
}

// app/api/jobs/recommendations/route.ts
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }