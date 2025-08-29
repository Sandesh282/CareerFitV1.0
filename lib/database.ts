import { createClient } from "@supabase/supabase-js"

// Database types
export interface User {
  id: string
  email: string
  name?: string
  image?: string
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  user_id: string
  phone?: string
  location?: string
  linkedin_url?: string
  github_url?: string
  portfolio_url?: string
  experience_level?: "entry" | "mid" | "senior" | "lead"
  primary_role?: string
  years_of_experience?: number
  created_at: string
  updated_at: string
}

export interface Resume {
  id: string
  user_id: string
  file_name: string
  file_url: string
  file_size?: number
  file_type?: string
  parsed_text?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface UserSkill {
  id: string
  user_id: string
  resume_id: string
  skill_name: string
  skill_category?: string
  proficiency_level?: "beginner" | "intermediate" | "advanced" | "expert"
  created_at: string
}

export interface ResumeAnalysis {
  id: string
  resume_id: string
  overall_score: number
  content_score: number
  formatting_score: number
  keywords_score: number
  ats_score: number
  strengths: string[]
  improvements: any[]
  missing_keywords: string[]
  ats_issues: string[]
  created_at: string
}

export interface JobPosting {
  id: string
  external_id?: string
  title: string
  company: string
  location?: string
  salary_min?: number
  salary_max?: number
  salary_currency: string
  job_type?: string
  description?: string
  requirements?: string[]
  benefits?: string[]
  company_size?: string
  industry?: string
  posted_date?: string
  expires_date?: string
  source_url?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface JobSkill {
  id: string
  job_id: string
  skill_name: string
  is_required: boolean
  importance_level: "low" | "medium" | "high" | "critical"
  created_at: string
}

export interface JobMatch {
  id: string
  user_id: string
  job_id: string
  match_score: number
  matched_skills: string[]
  missing_skills: string[]
  improvement_suggestions: any[]
  created_at: string
}

export interface JobApplication {
  id: string
  user_id: string
  job_id: string
  status: "applied" | "interviewing" | "offered" | "rejected" | "withdrawn"
  applied_date: string
  notes?: string
  created_at: string
  updated_at: string
}

// Database client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Database operations
export class DatabaseService {
  // User operations
  static async createUser(userData: Partial<User>): Promise<User | null> {
    const { data, error } = await supabase.from("users").insert(userData).select().single()

    if (error) {
      console.error("Error creating user:", error)
      return null
    }

    return data
  }

  static async getUserById(id: string): Promise<User | null> {
    const { data, error } = await supabase.from("users").select("*").eq("id", id).single()

    if (error) {
      console.error("Error fetching user:", error)
      return null
    }

    return data
  }

  static async getUserByEmail(email: string): Promise<User | null> {
    const { data, error } = await supabase.from("users").select("*").eq("email", email).single()

    if (error) {
      console.error("Error fetching user by email:", error)
      return null
    }

    return data
  }

  // Resume operations
  static async createResume(resumeData: Partial<Resume>): Promise<Resume | null> {
    const { data, error } = await supabase.from("resumes").insert(resumeData).select().single()

    if (error) {
      console.error("Error creating resume:", error)
      return null
    }

    return data
  }

  static async getUserActiveResume(userId: string): Promise<Resume | null> {
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (error) {
      console.error("Error fetching active resume:", error)
      return null
    }

    return data
  }

  static async updateResume(id: string, updates: Partial<Resume>): Promise<Resume | null> {
    const { data, error } = await supabase.from("resumes").update(updates).eq("id", id).select().single()

    if (error) {
      console.error("Error updating resume:", error)
      return null
    }

    return data
  }

  // Skills operations
  static async createUserSkills(skills: Partial<UserSkill>[]): Promise<UserSkill[] | null> {
    const { data, error } = await supabase.from("user_skills").insert(skills).select()

    if (error) {
      console.error("Error creating user skills:", error)
      return null
    }

    return data
  }

  static async getUserSkills(userId: string): Promise<UserSkill[] | null> {
    const { data, error } = await supabase.from("user_skills").select("*").eq("user_id", userId)

    if (error) {
      console.error("Error fetching user skills:", error)
      return null
    }

    return data
  }

  // Job operations
  static async getActiveJobs(limit = 50): Promise<JobPosting[] | null> {
    const { data, error } = await supabase
      .from("job_postings")
      .select("*")
      .eq("is_active", true)
      .order("posted_date", { ascending: false })
      .limit(limit)

    if (error) {
      console.error("Error fetching jobs:", error)
      return null
    }

    return data
  }

  static async getJobById(id: string): Promise<JobPosting | null> {
    const { data, error } = await supabase.from("job_postings").select("*").eq("id", id).single()

    if (error) {
      console.error("Error fetching job:", error)
      return null
    }

    return data
  }

  static async getJobSkills(jobId: string): Promise<JobSkill[] | null> {
    const { data, error } = await supabase.from("job_skills").select("*").eq("job_id", jobId)

    if (error) {
      console.error("Error fetching job skills:", error)
      return null
    }

    return data
  }

  // Job matching operations
  static async createJobMatch(matchData: Partial<JobMatch>): Promise<JobMatch | null> {
    const { data, error } = await supabase
      .from("job_matches")
      .upsert(matchData, { onConflict: "user_id,job_id" })
      .select()
      .single()

    if (error) {
      console.error("Error creating job match:", error)
      return null
    }

    return data
  }

  static async getUserJobMatches(userId: string, limit = 20): Promise<JobMatch[] | null> {
    const { data, error } = await supabase
      .from("job_matches")
      .select(
        `
        *,
        job_postings (*)
      `,
      )
      .eq("user_id", userId)
      .order("match_score", { ascending: false })
      .limit(limit)

    if (error) {
      console.error("Error fetching job matches:", error)
      return null
    }

    return data
  }

  // Resume analysis operations
  static async createResumeAnalysis(analysisData: Partial<ResumeAnalysis>): Promise<ResumeAnalysis | null> {
    const { data, error } = await supabase.from("resume_analyses").insert(analysisData).select().single()

    if (error) {
      console.error("Error creating resume analysis:", error)
      return null
    }

    return data
  }

  static async getLatestResumeAnalysis(resumeId: string): Promise<ResumeAnalysis | null> {
    const { data, error } = await supabase
      .from("resume_analyses")
      .select("*")
      .eq("resume_id", resumeId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (error) {
      console.error("Error fetching resume analysis:", error)
      return null
    }

    return data
  }
}
