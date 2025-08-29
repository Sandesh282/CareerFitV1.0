import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Input validation
  let body: { resumeText?: string; jobDescription?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const { resumeText, jobDescription } = body
  if (!resumeText || !jobDescription) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  try {
    // FastAPI backend integration point: calls external resume analysis service
    const response = await fetch(`${process.env.RESUME_API}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resumeText, jobDescription }),
    })

    if (!response.ok) {
      const text = await response.text()
      return NextResponse.json({ error: `Backend error: ${text}` }, { status: 502 })
    }

    const data = await response.json()
    return NextResponse.json({ analysis: data })
  } catch (error) {
    console.error("Backend error:", error)
    return NextResponse.json({ error: "Failed to analyze resume" }, { status: 500 })
  }
}
