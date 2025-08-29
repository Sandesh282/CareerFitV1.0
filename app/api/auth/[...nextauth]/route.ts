import { handlers, authOptions } from "@/lib/auth"

// Re-export NextAuth route handlers
export const { GET, POST } = handlers

// Export authOptions for use with getServerSession(authOptions) in API routes
export { authOptions }
