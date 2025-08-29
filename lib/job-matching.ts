import { DatabaseService, type UserSkill, type JobSkill } from "@/lib/database"

export interface MatchResult {
  jobId: string
  matchScore: number
  matchedSkills: string[]
  missingSkills: string[]
  improvementSuggestions: string[]
}

export class JobMatchingService {
  /**
   * Calculate job match score based on user skills and job requirements
   */
  static calculateMatchScore(
    userSkills: UserSkill[],
    jobSkills: JobSkill[],
  ): {
    score: number
    matchedSkills: string[]
    missingSkills: string[]
  } {
    if (jobSkills.length === 0) {
      return { score: 0, matchedSkills: [], missingSkills: [] }
    }

    const userSkillNames = new Set(userSkills.map((skill) => skill.skill_name.toLowerCase()))
    const matchedSkills: string[] = []
    const missingSkills: string[] = []

    let totalWeight = 0
    let matchedWeight = 0

    for (const jobSkill of jobSkills) {
      const skillName = jobSkill.skill_name.toLowerCase()
      let weight = 1

      // Weight skills based on importance and requirement
      switch (jobSkill.importance_level) {
        case "critical":
          weight = 4
          break
        case "high":
          weight = 3
          break
        case "medium":
          weight = 2
          break
        case "low":
          weight = 1
          break
      }

      if (jobSkill.is_required) {
        weight *= 1.5
      }

      totalWeight += weight

      if (userSkillNames.has(skillName)) {
        matchedSkills.push(jobSkill.skill_name)
        matchedWeight += weight
      } else {
        missingSkills.push(jobSkill.skill_name)
      }
    }

    const score = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0

    return {
      score: Math.min(score, 100),
      matchedSkills,
      missingSkills,
    }
  }

  /**
   * Generate improvement suggestions based on missing skills
   */
  static generateImprovementSuggestions(missingSkills: string[], jobTitle: string): string[] {
    const suggestions: string[] = []

    if (missingSkills.length === 0) {
      suggestions.push("Your skills are well-aligned with this position!")
      return suggestions
    }

    // Categorize missing skills
    const frontendSkills = ["React", "Vue", "Angular", "JavaScript", "TypeScript", "CSS", "HTML"]
    const backendSkills = ["Node.js", "Python", "Java", "C#", "PHP", "Ruby", "Go"]
    const databaseSkills = ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite"]
    const cloudSkills = ["AWS", "Azure", "GCP", "Docker", "Kubernetes"]
    const testingSkills = ["Jest", "Cypress", "Selenium", "Unit Testing"]

    const missingFrontend = missingSkills.filter((skill) =>
      frontendSkills.some((fs) => fs.toLowerCase() === skill.toLowerCase()),
    )
    const missingBackend = missingSkills.filter((skill) =>
      backendSkills.some((bs) => bs.toLowerCase() === skill.toLowerCase()),
    )
    const missingDatabase = missingSkills.filter((skill) =>
      databaseSkills.some((ds) => ds.toLowerCase() === skill.toLowerCase()),
    )
    const missingCloud = missingSkills.filter((skill) =>
      cloudSkills.some((cs) => cs.toLowerCase() === skill.toLowerCase()),
    )
    const missingTesting = missingSkills.filter((skill) =>
      testingSkills.some((ts) => ts.toLowerCase() === skill.toLowerCase()),
    )

    if (missingFrontend.length > 0) {
      suggestions.push(`Consider learning ${missingFrontend.join(", ")} to strengthen your frontend skills`)
    }

    if (missingBackend.length > 0) {
      suggestions.push(`Gain experience with ${missingBackend.join(", ")} for backend development`)
    }

    if (missingDatabase.length > 0) {
      suggestions.push(`Learn ${missingDatabase.join(", ")} to improve your database skills`)
    }

    if (missingCloud.length > 0) {
      suggestions.push(`Get certified in ${missingCloud.join(", ")} for cloud computing expertise`)
    }

    if (missingTesting.length > 0) {
      suggestions.push(`Add ${missingTesting.join(", ")} to your testing toolkit`)
    }

    // Add general suggestions
    if (missingSkills.length > 5) {
      suggestions.push("Focus on the most critical skills first, then gradually expand your expertise")
    }

    if (suggestions.length === 0) {
      suggestions.push(
        `Consider learning ${missingSkills.slice(0, 3).join(", ")} to better match this ${jobTitle} position`,
      )
    }

    return suggestions
  }

  /**
   * Find and calculate matches for a user against all active jobs
   */
  static async findJobMatches(userId: string): Promise<MatchResult[]> {
    try {
      // Get user skills
      const userSkills = await DatabaseService.getUserSkills(userId)
      if (!userSkills || userSkills.length === 0) {
        return []
      }

      // Get active jobs
      const jobs = await DatabaseService.getActiveJobs(100)
      if (!jobs || jobs.length === 0) {
        return []
      }

      const matches: MatchResult[] = []

      for (const job of jobs) {
        // Get job skills
        const jobSkills = await DatabaseService.getJobSkills(job.id)
        if (!jobSkills || jobSkills.length === 0) {
          continue
        }

        // Calculate match
        const { score, matchedSkills, missingSkills } = this.calculateMatchScore(userSkills, jobSkills)

        // Only include jobs with reasonable match scores
        if (score >= 30) {
          const improvementSuggestions = this.generateImprovementSuggestions(missingSkills, job.title)

          matches.push({
            jobId: job.id,
            matchScore: score,
            matchedSkills,
            missingSkills,
            improvementSuggestions,
          })

          // Save match to database
          await DatabaseService.createJobMatch({
            user_id: userId,
            job_id: job.id,
            match_score: score,
            matched_skills: matchedSkills,
            missing_skills: missingSkills,
            improvement_suggestions: improvementSuggestions,
          })
        }
      }

      // Sort by match score (highest first)
      matches.sort((a, b) => b.matchScore - a.matchScore)

      return matches
    } catch (error) {
      console.error("Error finding job matches:", error)
      return []
    }
  }

  /**
   * Get cached job matches for a user
   */
  static async getCachedJobMatches(userId: string): Promise<any[]> {
    try {
      const matches = await DatabaseService.getUserJobMatches(userId)
      return matches || []
    } catch (error) {
      console.error("Error getting cached job matches:", error)
      return []
    }
  }
}
