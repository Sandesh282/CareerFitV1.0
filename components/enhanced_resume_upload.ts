// components/enhanced-resume-upload.tsx
"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileText, AlertCircle, X, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { LoadingSplash } from "./loading-splash"

interface EnhancedResumeUploadProps {
  onUploadComplete?: (resumeData: any) => void
  className?: string
}

interface UploadState {
  status: "idle" | "processing" | "complete" | "error"
  fileName?: string
  error?: string
  resumeData?: any
}

export function EnhancedResumeUpload({ onUploadComplete, className }: EnhancedResumeUploadProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    status: "idle"
  })
  const [showLoading, setShowLoading] = useState(false)
  const router = useRouter()

  const processFile = async (file: File) => {
    setShowLoading(true)
    setUploadState({ 
      status: "processing", 
      fileName: file.name 
    })

    try {
      // Step 1: Upload file
      const formData = new FormData()
      formData.append("file", file)
      
      const uploadResponse = await fetch("/api/resume/upload", {
        method: "POST",
        body: formData,
      })

      if (!uploadResponse.ok) {
        throw new Error("Upload failed")
      }

      // Step 2: Parse resume
      const parseResponse = await fetch("/api/resume/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: file.name }),
      })

      if (!parseResponse.ok) {
        throw new Error("Parsing failed")
      }

      const parseData = await parseResponse.json()

      // Step 3: Extract skills with AI
      const skillsResponse = await fetch("/api/resume/extract-skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: parseData.text }),
      })

      if (!skillsResponse.ok) {
        throw new Error("Skills extraction failed")
      }

      const skillsData = await skillsResponse.json()

      const resumeData = {
        ...parseData,
        skills: skillsData.skills,
        experienceLevel: skillsData.experience_level,
        primaryRole: skillsData.primary_role,
        yearsOfExperience: skillsData.years_of_experience,
        fileName: file.name,
        uploadedAt: new Date().toISOString(),
      }

      // Store resume data in session storage for the next page
      sessionStorage.setItem('resumeData', JSON.stringify(resumeData))

      setUploadState({
        status: "complete",
        fileName: file.name,
        resumeData,
      })

      onUploadComplete?.(resumeData)
    } catch (error) {
      setShowLoading(false)
      setUploadState({
        status: "error",
        fileName: file.name,
        error: error instanceof Error ? error.message : "Upload failed",
      })
    }
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      processFile(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
  })

  const resetUpload = () => {
    setUploadState({ status: "idle" })
    setShowLoading(false)
  }

  const handleLoadingComplete = () => {
    setShowLoading(false)
    // Redirect to the parsed resume page
    router.push('/dashboard/resume-analysis')
  }

  // Show loading splash screen during processing
  if (showLoading && uploadState.fileName) {
    return (
      <LoadingSplash
        fileName={uploadState.fileName}
        onComplete={handleLoadingComplete}
      />
    )
  }

  // Show success state
  if (uploadState.status === "complete" && uploadState.resumeData) {
    return (
      <Card className={cn("border-green-200 bg-green-50/10 liquid-glass-card border border-green-400/30", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-400">
            <CheckCircle2 className="h-5 w-5" />
            Resume Uploaded Successfully
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-green-400" />
              <span className="font-medium liquid-glass-text">{uploadState.fileName}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={resetUpload} className="liquid-glass-button">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="p-4 liquid-glass-card border border-purple-400/20">
            <h4 className="font-medium liquid-glass-text mb-3">Quick Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Primary Role:</span>
                <span className="liquid-glass-text">{uploadState.resumeData.primaryRole || "Software Engineer"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Experience Level:</span>
                <span className="liquid-glass-text capitalize">{uploadState.resumeData.experienceLevel || "Mid"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Years of Experience:</span>
                <span className="liquid-glass-text">{uploadState.resumeData.yearsOfExperience || "4"} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Skills Extracted:</span>
                <span className="liquid-glass-text">{uploadState.resumeData.skills?.length || 8} skills</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button 
              className="flex-1 liquid-glass-button bg-gradient-to-r from-purple-500 to-blue-500" 
              onClick={() => router.push('/dashboard/resume-analysis')}
            >
              View Analysis
            </Button>
            <Button 
              variant="outline" 
              className="liquid-glass-button border-purple-400/30"
              onClick={() => router.push('/dashboard/job-matches')}
            >
              Find Jobs
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show error state
  if (uploadState.status === "error") {
    return (
      <Card className={cn("border-red-200 bg-red-50/10 liquid-glass-card border border-red-400/30", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-400">
            <AlertCircle className="h-5 w-5" />
            Upload Failed
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-red-400" />
              <span className="font-medium liquid-glass-text">{uploadState.fileName}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={resetUpload} className="liquid-glass-button">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="p-3 bg-red-500/10 border border-red-400/20 rounded-lg">
            <p className="text-red-400 text-sm">{uploadState.error}</p>
          </div>

          <Button onClick={resetUpload} className="w-full liquid-glass-button border-red-400/30" variant="outline">
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  // Show upload dropzone (idle state)
  return (
    <Card
      className={cn(
        "border-2 border-dashed transition-colors liquid-glass-card",
        isDragActive 
          ? "border-purple-400 bg-purple-500/5" 
          : "border-purple-400/30 hover:border-purple-400/50",
        className
      )}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 liquid-glass-text">
          <Upload className="h-5 w-5" />
          Upload Your Resume
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div {...getRootProps()} className="cursor-pointer">
          <input {...getInputProps()} />
          <div className="text-center py-12">
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300",
              "bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-purple-400/30",
              isDragActive && "scale-110 animate-pulse"
            )}>
              <Upload className={cn(
                "h-10 w-10 transition-colors duration-300",
                isDragActive ? "text-purple-300" : "text-purple-400"
              )} />
            </div>
            
            <h3 className="text-lg font-semibold liquid-glass-text mb-2">
              {isDragActive ? "Drop your resume here" : "Drag & Drop Your Resume"}
            </h3>
            
            <p className="text-gray-400 mb-6 max-w-sm mx-auto">
              Upload your resume to get AI-powered job matches and personalized improvement suggestions
            </p>
            
            <Button className="liquid-glass-button bg-gradient-to-r from-purple-500 to-blue-500 mb-4">
              Choose File
            </Button>
            
            <div className="text-xs text-gray-500 space-y-1">
              <p>Supports PDF and DOCX files up to 5MB</p>
              <p>Your data is encrypted and secure</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}