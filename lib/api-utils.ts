import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { z } from "zod"

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T = any> extends ApiResponse<T> {
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Error types
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode = 500,
    public code?: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

// Authentication helper
export async function requireAuth(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    throw new ApiError("Unauthorized", 401, "AUTH_REQUIRED")
  }

  return session
}

// Response helpers
export function successResponse<T>(data: T, message?: string): NextResponse<ApiResponse<T>> {
  return NextResponse.json({
    success: true,
    data,
    message,
  })
}

export function errorResponse(error: string | ApiError, statusCode?: number): NextResponse<ApiResponse> {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code,
      },
      { status: error.statusCode },
    )
  }

  return NextResponse.json(
    {
      success: false,
      error: typeof error === "string" ? error : "Internal server error",
    },
    { status: statusCode || 500 },
  )
}

export function paginatedResponse<T>(
  data: T[],
  pagination: { page: number; limit: number; total: number },
  message?: string,
): NextResponse<PaginatedResponse<T[]>> {
  return NextResponse.json({
    success: true,
    data,
    message,
    pagination: {
      ...pagination,
      totalPages: Math.ceil(pagination.total / pagination.limit),
    },
  })
}

// Validation helpers
export async function validateRequest<T>(request: NextRequest, schema: z.ZodSchema<T>): Promise<T> {
  try {
    const body = await request.json()
    return schema.parse(body)
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new ApiError(`Validation error: ${error.errors.map((e) => e.message).join(", ")}`, 400, "VALIDATION_ERROR")
    }
    throw new ApiError("Invalid request body", 400, "INVALID_BODY")
  }
}

export function validateQuery<T>(searchParams: URLSearchParams, schema: z.ZodSchema<T>): T {
  try {
    const params = Object.fromEntries(searchParams.entries())
    return schema.parse(params)
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new ApiError(
        `Query validation error: ${error.errors.map((e) => e.message).join(", ")}`,
        400,
        "QUERY_VALIDATION_ERROR",
      )
    }
    throw new ApiError("Invalid query parameters", 400, "INVALID_QUERY")
  }
}

// Rate limiting (simple in-memory implementation)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

export function rateLimit(identifier: string, maxRequests = 100, windowMs = 60000): boolean {
  const now = Date.now()
  const windowStart = now - windowMs

  // Clean up old entries
  for (const [key, value] of rateLimitMap.entries()) {
    if (value.resetTime < windowStart) {
      rateLimitMap.delete(key)
    }
  }

  const current = rateLimitMap.get(identifier)

  if (!current) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (current.resetTime < now) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (current.count >= maxRequests) {
    return false
  }

  current.count++
  return true
}

// Request wrapper with error handling
export function withErrorHandling(handler: (request: NextRequest, context?: any) => Promise<NextResponse>) {
  return async (request: NextRequest, context?: any): Promise<NextResponse> => {
    try {
      return await handler(request, context)
    } catch (error) {
      console.error("API Error:", error)

      if (error instanceof ApiError) {
        return errorResponse(error)
      }

      return errorResponse("Internal server error", 500)
    }
  }
}

// Logging helper
export function logApiRequest(request: NextRequest, userId?: string) {
  const timestamp = new Date().toISOString()
  const method = request.method
  const url = request.url
  const userAgent = request.headers.get("user-agent")

  console.log(`[${timestamp}] ${method} ${url} - User: ${userId || "anonymous"} - UA: ${userAgent}`)
}

// Common validation schemas
export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val, 10) : 1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? Math.min(Number.parseInt(val, 10), 100) : 20)),
})

export const idSchema = z.object({
  id: z.string().uuid("Invalid ID format"),
})

export const skillsSchema = z.object({
  skills: z.array(z.string()).min(1, "At least one skill is required"),
  experience_level: z.enum(["entry", "mid", "senior", "lead"]).optional(),
  primary_role: z.string().optional(),
  years_of_experience: z.number().min(0).max(50).optional(),
})

export const jobFilterSchema = z.object({
  location: z.string().optional(),
  job_type: z.string().optional(),
  min_salary: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val, 10) : undefined)),
  max_salary: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val, 10) : undefined)),
  company: z.string().optional(),
  industry: z.string().optional(),
  min_match_score: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val, 10) : 70)),
})
