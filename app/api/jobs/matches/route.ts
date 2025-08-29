import type { NextRequest } from "next/server"
import { requireAuth, successResponse, withErrorHandling, logApiRequest } from "@/lib/api-utils"

async function handler(request: NextRequest) {
  const session = await requireAuth(request)
  logApiRequest(request, session.user.id)

  // FastAPI backend integration point: calls external recommendation endpoint if available
  try {
    const response = await fetch(`${process.env.RESUME_API}/matches?userId=${encodeURIComponent(session.user.id)}`)
    if (response.ok) {
      const data = await response.json()
      return successResponse({ jobs: data })
    }
  } catch (e) {
    // Fall back to local strategy below if backend not available
  }

  // Fallback: return empty list (or wire to local JobMatchingService if added)
  return successResponse({ jobs: [] })
}

export const GET = withErrorHandling(handler)
