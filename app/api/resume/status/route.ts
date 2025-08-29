import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // In a real implementation, check if user has uploaded a resume
    // For now, assume they have one if they're logged in
    return NextResponse.json({ hasResume: true })
  } catch (error) {
    console.error("Resume status error:", error)
    return NextResponse.json({ error: "Failed to check resume status" }, { status: 500 })
  }
}
