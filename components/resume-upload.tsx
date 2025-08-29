"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle, AlertCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ResumeUploadProps {
  onUploadComplete?: (resumeData: any) => void
}

interface UploadState {
  status: "idle" | "uploading" | "parsing" | "extracting" | "complete" | "error"
  progress: number
  fileName?: string
  error?: string
  resumeData?: any
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    status: "idle",
    progress: 0,
  })

  const processFile = async (file: File) => {
    setUploadState({ status: "uploading", progress: 10, fileName: file.name })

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

      setUploadState((prev) => ({ ...prev, status: "parsing", progress: 40 }))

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
      setUploadState((prev) => ({ ...prev, status: "extracting", progress: 70 }))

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
        fileName: file.name,
        uploadedAt: new Date().toISOString(),
      }

      setUploadState({
        status: "complete",
        progress: 100,
        fileName: file.name,
        resumeData,
      })

      onUploadComplete?.(resumeData)
    } catch (error) {
      setUploadState({
        status: "error",
        progress: 0,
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
    setUploadState({ status: "idle", progress: 0 })
  }

  const getStatusMessage = () => {
    switch (uploadState.status) {
      case "uploading":
        return "Uploading your resume..."
      case "parsing":
        return "Extracting text from your resume..."
      case "extracting":
        return "Analyzing skills with AI..."
      case "complete":
        return "Resume processed successfully!"
      case "error":
        return uploadState.error || "Something went wrong"
      default:
        return ""
    }
  }

  if (uploadState.status === "complete" && uploadState.resumeData) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <CheckCircle className="h-5 w-5" />
            Resume Uploaded Successfully
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-green-600" />
              <span className="font-medium">{uploadState.fileName}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={resetUpload}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Extracted Skills:</p>
            <div className="flex flex-wrap gap-2">
              {uploadState.resumeData.skills?.slice(0, 8).map((skill: string, index: number) => (
                <Badge key={index} variant="secondary" className="bg-green-100 text-green-700">
                  {skill}
                </Badge>
              ))}
              {uploadState.resumeData.skills?.length > 8 && (
                <Badge variant="outline">+{uploadState.resumeData.skills.length - 8} more</Badge>
              )}
            </div>
          </div>

          <Button className="w-full" onClick={() => (window.location.href = "/dashboard/matches")}>
            Find Job Matches
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className={cn(
        "border-2 border-dashed transition-colors",
        isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-300",
        uploadState.status === "error" && "border-red-300 bg-red-50",
      )}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Resume
        </CardTitle>
      </CardHeader>
      <CardContent>
        {uploadState.status === "idle" ? (
          <div {...getRootProps()} className="cursor-pointer">
            <input {...getInputProps()} />
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-gray-600 mb-4">
                {isDragActive ? "Drop your resume here" : "Drag and drop your resume here, or click to browse"}
              </p>
              <Button>Choose File</Button>
              <p className="text-sm text-gray-500 mt-2">Supports PDF and DOCX files up to 5MB</p>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              {uploadState.status === "error" ? (
                <AlertCircle className="h-8 w-8 text-red-600" />
              ) : (
                <FileText className="h-8 w-8 text-blue-600" />
              )}
            </div>

            <div className="space-y-2">
              <p className="font-medium">{uploadState.fileName}</p>
              <p className="text-sm text-gray-600">{getStatusMessage()}</p>
            </div>

            {uploadState.status !== "error" && (
              <div className="w-full max-w-xs mx-auto">
                <Progress value={uploadState.progress} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">{uploadState.progress}% complete</p>
              </div>
            )}

            {uploadState.status === "error" && (
              <Button onClick={resetUpload} variant="outline">
                Try Again
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
