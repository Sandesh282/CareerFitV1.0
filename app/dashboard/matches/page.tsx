"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Building2,
  DollarSign,
  Clock,
  Star,
  ExternalLink,
  Search,
  Filter,
  ArrowLeft,
  Briefcase,
  Users,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import { useSession } from "next-auth/react"

interface JobMatch {
  id: string
  title: string
  company: string
  location: string
  salary: string
  type: string
  posted: string
  matchScore: number
  description: string
  requirements: string[]
  benefits: string[]
  companySize: string
  industry: string
  logo?: string
  url: string
  matchedSkills: string[]
  missingSkills: string[]
}

export default function JobMatchesPage() {
  const { data: session } = useSession()
  const [jobs, setJobs] = useState<JobMatch[]>([])
  const [filteredJobs, setFilteredJobs] = useState<JobMatch[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [salaryRange, setSalaryRange] = useState([0])
  const [jobType, setJobType] = useState("All types")
  const [minMatchScore, setMinMatchScore] = useState([70])

  useEffect(() => {
    fetchJobMatches()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [jobs, searchTerm, locationFilter, salaryRange, jobType, minMatchScore])

  const fetchJobMatches = async () => {
    try {
      const response = await fetch("/api/jobs/matches")
      const data = await response.json()
      setJobs(data.jobs || [])
    } catch (error) {
      console.error("Failed to fetch job matches:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterJobs = () => {
    let filtered = jobs

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (locationFilter) {
      filtered = filtered.filter((job) => job.location.toLowerCase().includes(locationFilter.toLowerCase()))
    }

    if (jobType !== "All types") {
      filtered = filtered.filter((job) => job.type === jobType)
    }

    filtered = filtered.filter((job) => job.matchScore >= minMatchScore[0])

    // Sort by match score (highest first)
    filtered.sort((a, b) => b.matchScore - a.matchScore)

    setFilteredJobs(filtered)
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100"
    if (score >= 80) return "text-blue-600 bg-blue-100"
    if (score >= 70) return "text-yellow-600 bg-yellow-100"
    return "text-gray-600 bg-gray-100"
  }

  const getMatchScoreLabel = (score: number) => {
    if (score >= 90) return "Excellent Match"
    if (score >= 80) return "Great Match"
    if (score >= 70) return "Good Match"
    return "Fair Match"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                CareerFit
              </h1>
              <div></div>
            </div>
          </div>
        </nav>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Finding your perfect job matches...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              CareerFit
            </h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Job Matches</h1>
          <p className="text-gray-600">
            Found {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} matching your profile
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Job title, company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="City, state, remote..."
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Job Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Job Type</label>
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All types">All types</SelectItem>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="Remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Match Score */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Minimum Match Score: {minMatchScore[0]}%</label>
                  <Slider
                    value={minMatchScore}
                    onValueChange={setMinMatchScore}
                    max={100}
                    min={50}
                    step={5}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Results */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {filteredJobs.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No jobs found</h3>
                    <p className="text-gray-600">Try adjusting your filters or search terms</p>
                  </CardContent>
                </Card>
              ) : (
                filteredJobs.map((job) => (
                  <Card key={job.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-semibold">{job.title}</h3>
                            <Badge className={`${getMatchScoreColor(job.matchScore)} border-0`}>
                              <Star className="h-3 w-3 mr-1" />
                              {job.matchScore}% {getMatchScoreLabel(job.matchScore)}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                              <Building2 className="h-4 w-4" />
                              {job.company}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              {job.salary}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {job.posted}
                            </div>
                          </div>
                        </div>
                        <Button asChild>
                          <a href={job.url} target="_blank" rel="noopener noreferrer">
                            Apply <ExternalLink className="h-4 w-4 ml-2" />
                          </a>
                        </Button>
                      </div>

                      <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium text-green-700 mb-2">Matching Skills</h4>
                          <div className="flex flex-wrap gap-1">
                            {job.matchedSkills.slice(0, 6).map((skill, index) => (
                              <Badge key={index} variant="secondary" className="bg-green-100 text-green-700 text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {job.matchedSkills.length > 6 && (
                              <Badge variant="outline" className="text-xs">
                                +{job.matchedSkills.length - 6}
                              </Badge>
                            )}
                          </div>
                        </div>
                        {job.missingSkills.length > 0 && (
                          <div>
                            <h4 className="font-medium text-orange-700 mb-2">Skills to Learn</h4>
                            <div className="flex flex-wrap gap-1">
                              {job.missingSkills.slice(0, 4).map((skill, index) => (
                                <Badge
                                  key={index}
                                  variant="secondary"
                                  className="bg-orange-100 text-orange-700 text-xs"
                                >
                                  {skill}
                                </Badge>
                              ))}
                              {job.missingSkills.length > 4 && (
                                <Badge variant="outline" className="text-xs">
                                  +{job.missingSkills.length - 4}
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <Separator className="my-4" />

                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {job.companySize}
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4" />
                            {job.industry}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {job.type}
                          </Badge>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/matches/${job.id}`}>View Details</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
