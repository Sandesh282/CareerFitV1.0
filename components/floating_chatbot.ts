// components/floating-chatbot.tsx
"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Minimize2,
  FileText,
  Target,
  TrendingUp,
  HelpCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  suggestions?: string[]
}

interface ChatbotProps {
  className?: string
}

const initialMessages: Message[] = [
  {
    id: "1",
    text: "Hi! I'm your CareerFit AI assistant. I can help you with resume improvements, job search strategies, and career advice. What would you like to know?",
    sender: "bot",
    timestamp: new Date(),
    suggestions: [
      "How can I improve my resume?",
      "What skills should I learn?",
      "Help me prepare for interviews",
      "Find similar jobs to analyze"
    ]
  }
]

const quickResponses = {
  "resume": {
    text: "I can help you improve your resume in several ways:\n\n• **ATS Optimization**: Make your resume pass applicant tracking systems\n• **Keywords**: Add relevant industry keywords\n• **Formatting**: Improve structure and readability\n• **Content**: Strengthen your experience descriptions\n\nWould you like me to analyze a specific section of your resume?",
    suggestions: [
      "Analyze my work experience",
      "Check my skills section",
      "Review my summary",
      "ATS compatibility tips"
    ]
  },
  "skills": {
    text: "Based on your current profile and job market trends, here are some high-demand skills you could develop:\n\n• **Technical**: GraphQL, Kubernetes, TypeScript, AWS\n• **Soft Skills**: Leadership, Project Management, Communication\n• **Emerging**: AI/ML basics, Cloud Architecture\n\nWhich area interests you most?",
    suggestions: [
      "Show me learning resources",
      "Create a learning plan",
      "Find skill-building projects",
      "Check market demand"
    ]
  },
  "interview": {
    text: "I can help you prepare for interviews with:\n\n• **Common Questions**: Practice answers for typical interview questions\n• **STAR Method**: Structure your responses effectively\n• **Company Research**: Tips on researching your target company\n• **Technical Prep**: Code challenges and system design questions\n\nWhat type of interview are you preparing for?",
    suggestions: [
      "Practice behavioral questions",
      "Technical interview prep",
      "Salary negotiation tips",
      "Post-interview follow-up"
    ]
  },
  "jobs": {
    text: "I can help you find and analyze job opportunities:\n\n• **Job Search**: Find roles matching your profile\n• **Company Analysis**: Research potential employers\n• **Application Strategy**: Optimize your approach\n• **Market Insights**: Understand salary ranges and trends\n\nWhat would you like to explore?",
    suggestions: [
      "Find similar roles",
      "Research companies",
      "Salary expectations",
      "Application timeline"
    ]
  }
}

export function FloatingChatbot({ className }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [hasNewMessage, setHasNewMessage] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' })
      }, 100)
      
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }
  }, [messages, isOpen, isMinimized])

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase()
    let response = quickResponses.resume // default response
    
    if (lowerMessage.includes('resume') || lowerMessage.includes('cv')) {
      response = quickResponses.resume
    } else if (lowerMessage.includes('skill') || lowerMessage.includes('learn')) {
      response = quickResponses.skills
    } else if (lowerMessage.includes('interview') || lowerMessage.includes('prepare')) {
      response = quickResponses.interview
    } else if (lowerMessage.includes('job') || lowerMessage.includes('position') || lowerMessage.includes('role')) {
      response = quickResponses.jobs
    } else {
      // Generic helpful response
      response = {
        text: "I'm here to help with your career development! I can assist with:\n\n• Resume optimization and ATS compatibility\n• Job search strategies and recommendations\n• Interview preparation and practice\n• Skill development planning\n• Salary negotiation tips\n\nWhat specific area would you like to focus on?",
        suggestions: [
          "Improve my resume",
          "Find better job matches",
          "Prepare for interviews",
          "Plan my career growth"
        ]
      }
    }

    return {
      id: Date.now().toString(),
      text: response.text,
      sender: "bot",
      timestamp: new Date(),
      suggestions: response.suggestions
    }
  }

  const sendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: "user",
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.text)
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
      
      if (!isOpen) {
        setHasNewMessage(true)
      }
    }, 1500)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
    setTimeout(() => sendMessage(), 100)
  }

  const toggleChat = () => {
    setIsOpen(!isOpen)
    setHasNewMessage(false)
    if (!isOpen) {
      setIsMinimized(false)
    }
  }

  const minimizeChat = () => {
    setIsMinimized(!isMinimized)
  }

  return (
    <div className={cn("fixed bottom-6 right-6 z-50", className)}>
      {/* Chat Window */}
      {isOpen && (
        <Card className={cn(
          "w-80 h-96 mb-4 liquid-glass-card border-0 transition-all duration-300 transform",
          isMinimized ? "h-14" : "h-96"
        )}>
          {/* Header */}
          <CardHeader className="p-4 border-b border-purple-400/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <CardTitle className="text-sm liquid-glass-text">CareerFit AI</CardTitle>
                  <p className="text-xs text-green-400">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={minimizeChat}
                  className="h-6 w-6 p-0 hover:bg-purple-500/20"
                >
                  <Minimize2 className="h-3 w-3 liquid-glass-text" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleChat}
                  className="h-6 w-6 p-0 hover:bg-purple-500/20"
                >
                  <X className="h-3 w-3 liquid-glass-text" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Chat Content */}
          {!isMinimized && (
            <CardContent className="p-0 h-full flex flex-col">
              {/* Messages */}
              <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-2 animate-fade-up",
                        message.sender === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {message.sender === "bot" && (
                        <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-3 h-3 text-white" />
                        </div>
                      )}
                      
                      <div className={cn(
                        "max-w-[80%] rounded-lg p-3 text-sm",
                        message.sender === "user" 
                          ? "bg-purple-500 text-white ml-8" 
                          : "bg-slate-800/50 border border-purple-400/20 liquid-glass-text"
                      )}>
                        <p className="whitespace-pre-wrap">{message.text}</p>
                        
                        {message.suggestions && (
                          <div className="mt-3 space-y-1">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="ghost"
                                size="sm"
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="h-auto p-2 text-xs text-left justify-start w-full hover:bg-purple-500/20 text-purple-300 border border-purple-400/20"
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {message.sender === "user" && (
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-2 animate-fade-up">
                      <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <Bot className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-slate-800/50 border border-purple-400/20 rounded-lg p-3 flex items-center gap-1">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-4 border-t border-purple-400/20">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Ask me anything about your career..."
                    className="bg-slate-800/50 border-purple-400/30 liquid-glass-text text-sm"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    size="sm"
                    className="liquid-glass-button bg-gradient-to-r from-purple-500 to-blue-500 px-3"
                  >
                    {isTyping ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      )}

      {/* Floating Button */}
      <Button
        onClick={toggleChat}
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110",
          "bg-gradient-to-br from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600",
          "animate-float relative overflow-hidden",
          isOpen && "rotate-0 scale-90"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
        {hasNewMessage && !isOpen && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
            <span className="text-xs text-white font-bold">!</span>
          </div>
        )}
        <MessageCircle className={cn(
          "h-6 w-6 text-white transition-transform duration-200",
          isOpen && "rotate-90"
        )} />
      </Button>
    </div>
  )
}