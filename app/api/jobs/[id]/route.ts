import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

// Mock detailed job data
const mockJobDetails: Record<string, any> = {
  "1": {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    type: "Full-time",
    posted: "2 days ago",
    matchScore: 92,
    description:
      "We're looking for a Senior Frontend Developer to join our team and help build the next generation of web applications. You'll work with React, TypeScript, and modern web technologies to create exceptional user experiences. This role offers the opportunity to work on cutting-edge projects with a talented team of engineers.",
    requirements: ["React", "TypeScript", "Node.js", "GraphQL", "AWS"],
    benefits: ["Health insurance", "401k matching", "Flexible PTO", "Remote work", "Stock options", "Learning budget"],
    companySize: "100-500 employees",
    industry: "Technology",
    url: "https://techcorp.com/jobs/senior-frontend-developer",
    matchedSkills: ["React", "TypeScript", "Node.js", "JavaScript", "Git"],
    missingSkills: ["GraphQL", "AWS"],
    companyDescription:
      "TechCorp is a leading technology company focused on building innovative software solutions. We're committed to creating a diverse and inclusive workplace where everyone can thrive.",
    responsibilities: [
      "Develop and maintain high-quality React applications",
      "Collaborate with designers and backend engineers",
      "Write clean, maintainable, and well-tested code",
      "Participate in code reviews and technical discussions",
      "Mentor junior developers and share knowledge",
    ],
    qualifications: [
      "5+ years of experience with React and TypeScript",
      "Strong understanding of modern JavaScript (ES6+)",
      "Experience with state management libraries",
      "Knowledge of testing frameworks (Jest, React Testing Library)",
      "Excellent communication and collaboration skills",
    ],
    improvementSuggestions: [
      "Learn GraphQL to strengthen your API integration skills",
      "Get AWS certification to boost your cloud computing knowledge",
      "Build a portfolio project showcasing advanced React patterns",
      "Contribute to open source React projects",
    ],
  },
  "2": {
    id: "2",
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "Remote",
    salary: "$100k - $140k",
    type: "Full-time",
    posted: "1 week ago",
    matchScore: 88,
    description:
      "Join our fast-growing startup as a Full Stack Engineer. You'll work on both frontend and backend systems using modern technologies like React, Node.js, and PostgreSQL. This is a great opportunity to have significant impact in a dynamic environment.",
    requirements: ["React", "Node.js", "PostgreSQL", "Docker", "Python"],
    benefits: ["Equity", "Health insurance", "Remote work", "Learning budget", "Flexible hours"],
    companySize: "10-50 employees",
    industry: "Fintech",
    url: "https://startupxyz.com/careers/full-stack-engineer",
    matchedSkills: ["React", "Node.js", "PostgreSQL", "JavaScript", "Python"],
    missingSkills: ["Docker"],
    companyDescription:
      "StartupXYZ is revolutionizing the fintech space with innovative solutions. We're a small but mighty team building the future of financial technology.",
    responsibilities: [
      "Build and maintain full-stack web applications",
      "Design and implement RESTful APIs",
      "Work with databases and optimize queries",
      "Deploy applications using modern DevOps practices",
      "Collaborate closely with product and design teams",
    ],
    qualifications: [
      "3+ years of full-stack development experience",
      "Proficiency in React and Node.js",
      "Experience with relational databases",
      "Understanding of software development best practices",
      "Startup experience preferred",
    ],
    improvementSuggestions: [
      "Learn Docker for containerization and deployment",
      "Practice system design for scalable applications",
      "Gain experience with microservices architecture",
      "Study fintech regulations and compliance",
    ],
  },
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const job = mockJobDetails[params.id]

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    return NextResponse.json({ job })
  } catch (error) {
    console.error("Job detail error:", error)
    return NextResponse.json({ error: "Failed to fetch job details" }, { status: 500 })
  }
}
