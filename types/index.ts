export interface User {
  id: string
  email: string
  name?: string
  created_at: string
  updated_at: string
}

export interface Resume {
  id: string
  user_id: string
  filename: string
  file_url: string
  parsed_text: string
  skills: string[]
  experience_years?: number
  education?: string
  created_at: string
  updated_at: string
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary_min?: number
  salary_max?: number
  description: string
  requirements: string[]
  skills_required: string[]
  job_type: "full-time" | "part-time" | "contract" | "internship"
  remote: boolean
  created_at: string
  updated_at: string
}

export interface JobMatch {
  id: string
  user_id: string
  job_id: string
  match_score: number
  matching_skills: string[]
  missing_skills: string[]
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
  suggestions: Suggestion[]
  missing_keywords: string[]
  created_at: string
}

export interface Suggestion {
  category: "content" | "formatting" | "keywords" | "ats"
  priority: "high" | "medium" | "low"
  title: string
  description: string
  example?: string
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface JobMatchWithDetails extends JobMatch {
  job: Job
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
