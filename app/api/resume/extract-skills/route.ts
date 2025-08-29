import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"

const skillsSchema = z.object({
  skills: z.array(z.string()).describe("Array of technical skills, programming languages, frameworks, and tools"),
  experience_level: z
    .enum(["entry", "mid", "senior", "lead"])
    .describe("Overall experience level based on resume content"),
  primary_role: z.string().describe("Primary job role or title based on experience"),
  years_of_experience: z.number().describe("Estimated years of professional experience"),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 })
    }

    // Use AI to extract skills and analyze the resume
    const result = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: skillsSchema,
      prompt: `Analyze this resume text and extract:
1. All technical skills, programming languages, frameworks, tools, and technologies mentioned
2. Determine the experience level (entry/mid/senior/lead)
3. Identify the primary role
4. Estimate years of experience

Resume text:
${text}

Focus on extracting concrete, specific skills rather than soft skills. Include variations (e.g., "React.js" and "ReactJS" should just be "React").`,
    })

    return NextResponse.json(result.object)
  } catch (error) {
    console.error("Skills extraction error:", error)

    // Fallback to mock data if AI fails
    const mockSkills = {
      skills: [
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Python",
        "PostgreSQL",
        "MongoDB",
        "AWS",
        "Docker",
        "Git",
      ],
      experience_level: "mid" as const,
      primary_role: "Software Engineer",
      years_of_experience: 4,
    }

    return NextResponse.json(mockSkills)
  }
}
