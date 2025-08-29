import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { improvements } = await request.json()

    // In a real implementation, fetch the user's actual resume content
    const mockResumeText = `John Doe
Software Engineer
john.doe@email.com | (555) 123-4567

EXPERIENCE
Senior Software Engineer | TechCorp | 2021-Present
• Developed React applications
• Worked with team members
• Fixed bugs and issues

Software Engineer | StartupXYZ | 2019-2021
• Built web applications
• Used JavaScript and other technologies

SKILLS
JavaScript, React, Node.js, Python

EDUCATION
Bachelor of Science in Computer Science | University of Technology | 2019`

    const result = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Rewrite this resume applying the following improvements:

Original Resume:
${mockResumeText}

Improvements to apply:
${improvements.map((imp: any) => `- ${imp.category}: ${imp.suggestion}`).join("\n")}

Requirements:
1. Add a compelling professional summary
2. Use action verbs and quantify achievements
3. Include relevant keywords for ATS optimization
4. Improve formatting and structure
5. Make experience descriptions more impactful
6. Organize skills by category

Return the complete improved resume in a professional format.`,
    })

    return NextResponse.json({ improvedResume: result.text })
  } catch (error) {
    console.error("Resume improvement error:", error)

    // Fallback improved resume
    const mockImprovedResume = `JOHN DOE
Software Engineer
john.doe@email.com | (555) 123-4567 | LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe

PROFESSIONAL SUMMARY
Results-driven Software Engineer with 4+ years of experience developing scalable web applications using React, Node.js, and cloud technologies. Proven track record of improving application performance by 30% and delivering high-quality solutions in fast-paced Agile environments. Passionate about clean code, user experience, and continuous learning.

TECHNICAL SKILLS
• Frontend: React, JavaScript, TypeScript, HTML5, CSS3, Redux
• Backend: Node.js, Python, REST APIs, GraphQL
• Databases: PostgreSQL, MongoDB
• Cloud & DevOps: AWS, Docker, CI/CD, Git
• Methodologies: Agile, Scrum, Test-Driven Development

PROFESSIONAL EXPERIENCE

Senior Software Engineer | TechCorp | San Francisco, CA | 2021-Present
• Developed and maintained 5+ React applications serving 10,000+ daily active users, improving page load times by 30% through code optimization and lazy loading implementation
• Collaborated with cross-functional teams of 8+ members to deliver features on time, resulting in 95% sprint completion rate
• Implemented automated testing strategies reducing bug reports by 40% and improving code quality
• Mentored 3 junior developers, conducting code reviews and knowledge sharing sessions

Software Engineer | StartupXYZ | Remote | 2019-2021
• Built responsive web applications using React, TypeScript, and Node.js, supporting 50% user growth
• Designed and implemented RESTful APIs handling 1M+ requests per day with 99.9% uptime
• Optimized database queries and application architecture, reducing response times by 25%
• Participated in Agile development processes and contributed to technical decision-making

EDUCATION
Bachelor of Science in Computer Science | University of Technology | 2019
Relevant Coursework: Data Structures, Algorithms, Software Engineering, Database Systems

PROJECTS
• Personal Portfolio Website: Built with React and deployed on AWS, showcasing technical skills and projects
• Task Management App: Full-stack application with React frontend and Node.js backend, featuring real-time updates`

    return NextResponse.json({ improvedResume: mockImprovedResume })
  }
}
