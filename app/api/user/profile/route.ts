import type { NextRequest } from "next/server"
import { requireAuth, successResponse, withErrorHandling, validateRequest } from "@/lib/api-utils"
import { DatabaseService } from "@/lib/database"
import { z } from "zod"

const profileSchema = z.object({
  phone: z.string().optional(),
  location: z.string().optional(),
  linkedin_url: z.string().url().optional().or(z.literal("")),
  github_url: z.string().url().optional().or(z.literal("")),
  portfolio_url: z.string().url().optional().or(z.literal("")),
  experience_level: z.enum(["entry", "mid", "senior", "lead"]).optional(),
  primary_role: z.string().optional(),
  years_of_experience: z.number().min(0).max(50).optional(),
})

// GET user profile
async function getHandler(request: NextRequest) {
  const session = await requireAuth(request)

  const user = await DatabaseService.getUserById(session.user.id)
  if (!user) {
    throw new Error("User not found")
  }

  // Get user profile if exists
  const { data: profile } = await DatabaseService.supabase
    .from("user_profiles")
    .select("*")
    .eq("user_id", session.user.id)
    .single()

  return successResponse({
    user,
    profile: profile || null,
  })
}

// PUT update user profile
async function putHandler(request: NextRequest) {
  const session = await requireAuth(request)
  const profileData = await validateRequest(request, profileSchema)

  // Upsert user profile
  const { data: profile, error } = await DatabaseService.supabase
    .from("user_profiles")
    .upsert(
      {
        user_id: session.user.id,
        ...profileData,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    )
    .select()
    .single()

  if (error) {
    throw new Error("Failed to update profile")
  }

  return successResponse(profile, "Profile updated successfully")
}

export const GET = withErrorHandling(getHandler)
export const PUT = withErrorHandling(putHandler)
