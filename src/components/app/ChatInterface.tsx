"use client"
import { useState, useRef, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Node, Edge } from 'reactflow'
import Link from 'next/link'
import { makeChatRequest } from '@/app/helper/chat.request'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  flowData?: { nodes: Node[], edges: Edge[] }
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const currentMessageId = useRef<string>('')

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const messageId = `msg-${Date.now()}`
    currentMessageId.current = messageId

    // Add user message
    const userMessage: Message = {
      id: `user-${messageId}`,
      type: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setIsExpanded(true)

    // Prepare assistant message
    const assistantMessage: Message = {
      id: messageId,
      type: 'assistant',
      content: '',
      timestamp: new Date(),
      flowData: { nodes: [], edges: [] }
    }

    setMessages(prev => [...prev, assistantMessage])

    // Reset flow tracking
    let nodeCounter = 0
    let edgeCounter = 0
    let currentToolId: string | null = null
    let currentNodeId: string | null = null
    const nodes: Node[] = []
    const edges: Edge[] = []

    try {
      await makeChatRequest(input, (data) => {
        // Update assistant message content
        if (data.type === 'text' && data.content) {
          setMessages(prev => prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, content: msg.content + data.content }
              : msg
          ))
        }

        // Handle flow data
        const toolKey = data.tool?.id || data.type
        if (currentToolId !== toolKey) {
          const nodeId = `node-${nodeCounter}`
          currentToolId = toolKey
          currentNodeId = nodeId

          const x = nodeCounter * 300
          // Alternating sine wave extremes: even nodes at top, odd at bottom
          let y = 300 // center
          if (nodeCounter > 0 && nodeCounter < nodes.length + 1) {
            if (nodeCounter % 2 === 1) {
              y = 150 // top extreme
            } else {
              y = 450 // bottom extreme
            }
          }

          const newNode: Node = {
            id: nodeId,
            type: 'toolNode',
            position: { x, y },
            data: { 
              label: `${data.type}${data.tool ? `: ${data.tool.name}` : ''}`,
              content: data.content,
              tool: data.tool,
              timestamp: data.timestamp,
              type: data.type,
              nodeIndex: nodeCounter + 1
            }
          }

          nodes.push(newNode)
          nodeCounter++

          if (nodes.length > 1) {
            const prevNodeId = `node-${nodeCounter - 2}`
            const newEdge: Edge = {
              id: `edge-${edgeCounter++}`,
              source: prevNodeId,
              target: nodeId,
              animated: true,
              style: { 
                stroke: '#3b82f6', 
                strokeWidth: 3,
                strokeDasharray: '5,5'
              },
              type: 'smoothstep'
            }
            edges.push(newEdge)
          }
        } else if (currentNodeId) {
          // Update existing node
          const nodeIndex = nodes.findIndex(n => n.id === currentNodeId)
          if (nodeIndex !== -1) {
            nodes[nodeIndex] = {
              ...nodes[nodeIndex],
              data: {
                ...nodes[nodeIndex].data,
                content: nodes[nodeIndex].data.content + (data.content || ''),
                tool: data.tool || nodes[nodeIndex].data.tool,
                timestamp: data.timestamp
              }
            }
          }
        }

        // Update message with flow data and localStorage for real-time updates
        const currentFlowData = { nodes: [...nodes], edges: [...edges] }
        setMessages(prev => prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, flowData: currentFlowData }
            : msg
        ))
        
        // Update localStorage for real-time flow page updates
        localStorage.setItem('currentFlowData', JSON.stringify(currentFlowData))
      })
    } catch (error) {
      console.error('Chat request failed:', error)
    }

    setIsLoading(false)
  }

  const openFlowView = (flowData: { nodes: Node[], edges: Edge[] }) => {
    localStorage.setItem('currentFlowData', JSON.stringify(flowData))
    window.open('/flow', '_blank')
  }

  return (
    <div className={`relative overflow-hidden transition-all duration-700 ease-in-out ${
      isExpanded ? 'min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50' : 'min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100'
    }`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-indigo-400/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-400/10 to-blue-600/10 rounded-full blur-2xl animate-spin" style={{animationDuration: '20s'}}></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-16 h-16 border-2 border-blue-300/30 rotate-45 animate-float" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-32 w-12 h-12 bg-purple-400/20 rounded-full animate-float-reverse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-8 h-8 bg-gradient-to-r from-pink-400/30 to-orange-400/30 transform rotate-12 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-20 w-6 h-20 bg-gradient-to-b from-cyan-300/20 to-blue-500/20 rounded-full animate-sway" style={{animationDelay: '0.5s'}}></div>
        
        {/* Moving lines/paths */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full opacity-20">
            <path d="M0,100 Q250,50 500,100 T1000,100" stroke="url(#gradient1)" strokeWidth="2" fill="none" className="animate-draw" />
            <path d="M0,200 Q300,150 600,200 T1200,200" stroke="url(#gradient2)" strokeWidth="1.5" fill="none" className="animate-draw" style={{animationDelay: '1s'}} />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Orbiting elements */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 animate-orbit">
          <div className="w-3 h-3 bg-blue-400/50 rounded-full"></div>
        </div>
        <div className="absolute top-3/4 right-1/4 w-40 h-40 animate-orbit-reverse" style={{animationDelay: '2s'}}>
          <div className="w-2 h-2 bg-purple-400/50 rounded-full"></div>
        </div>
      </div>
      
      {/* Floating Particles & Interactive Elements */}
      {!isExpanded && (
        <>
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className={`absolute rounded-full ${
                  i % 3 === 0 ? 'w-3 h-3 bg-gradient-to-r from-blue-400/40 to-purple-500/40 animate-bounce' :
                  i % 3 === 1 ? 'w-2 h-2 bg-gradient-to-r from-pink-400/50 to-orange-400/50 animate-pulse' :
                  'w-1 h-1 bg-cyan-400/60 animate-ping'
                }`}
                style={{
                  left: `${10 + (i * 7) % 80}%`,
                  top: `${20 + (i * 11) % 60}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: `${2 + (i % 3)}s`
                }}
              />
            ))}
          </div>
          
          {/* Floating Icons */}
          <div className="absolute inset-0 pointer-events-none">
            {['🤖', '💬', '⚡', '🚀', '✨', '🔮'].map((icon, i) => (
              <div
                key={icon}
                className="absolute text-2xl animate-float opacity-60"
                style={{
                  left: `${15 + i * 12}%`,
                  top: `${25 + (i % 2) * 30}%`,
                  animationDelay: `${i * 0.8}s`,
                  animationDuration: `${4 + i}s`
                }}
              >
                {icon}
              </div>
            ))}
          </div>
          
          {/* Connecting Lines Animation */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <svg className="w-full h-full">
              {[...Array(5)].map((_, i) => (
                <circle
                  key={i}
                  cx={`${30 + i * 15}%`}
                  cy={`${40 + (i % 2) * 20}%`}
                  r="2"
                  fill={`hsl(${200 + i * 30}, 70%, 60%)`}
                  className="animate-pulse"
                  style={{animationDelay: `${i * 0.4}s`}}
                />
              ))}
              <path
                d="M30% 40% Q50% 20% 70% 40% Q85% 60% 100% 40%"
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="5,5"
                className="animate-dash"
              />
            </svg>
          </div>
        </>
      )}
      
      <div className={`relative z-10 w-full max-w-4xl mx-auto p-6 transition-all duration-700 ${
        isExpanded ? 'h-screen flex flex-col' : ''
      }`}>
        
        {/* Header */}
        <div className={`text-center transition-all duration-700 ${
          isExpanded ? 'mb-4 flex-shrink-0' : 'mb-8'
        }`}>
          <div className={`inline-flex items-center gap-3 transition-all duration-700 ${
            isExpanded ? 'mb-2' : 'mb-4'
          }`}>
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center animate-pulse">
                <span className="text-white text-lg">🤖</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <h1 className={`font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent transition-all duration-700 ${
              isExpanded ? 'text-xl' : 'text-4xl'
            }`}>
              AI Assistant
            </h1>
          </div>
          {!isExpanded && (
            <p className="text-gray-600 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
              Start a conversation with our intelligent assistant
            </p>
          )}
        </div>

        {/* Messages Container */}
        {isExpanded && (
          <div className="flex-1 overflow-y-auto mb-4 space-y-4 bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-xl">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                    : 'bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl'
                }`}>
                  {message.type === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      AI Assistant
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.type === 'assistant' && message.flowData && message.flowData.nodes.length > 0 && !isLoading && (
                    <Button
                      onClick={() => openFlowView(message.flowData!)}
                      variant="outline"
                      size="sm"
                      className="mt-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0 hover:from-purple-600 hover:to-blue-600 animate-pulse hover:animate-none transition-all duration-300"
                    >
                      🔍 View Workflow
                    </Button>
                  )}
                  <div className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-slide-in">
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    AI Assistant is thinking...
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-bounce"></div>
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-red-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                    {messages.length > 0 && messages[messages.length - 1]?.flowData?.nodes.length > 0 && (
                      <Button
                        onClick={() => openFlowView(messages[messages.length - 1].flowData!)}
                        variant="outline"
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 text-xs px-2 py-1"
                      >
                        🔍 View Workflow
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className={`flex gap-3 flex-shrink-0 transition-all duration-500 ${
          isExpanded ? 'bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg' : 'bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-white/30'
        }`}>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isExpanded ? "Continue the conversation..." : "Start your conversation here..."}
            disabled={isLoading}
            className="flex-1 border-0 bg-transparent focus:ring-2 focus:ring-blue-400/50 placeholder:text-gray-400 text-lg"
          />
          <Button 
            type="submit" 
            disabled={isLoading || !input.trim()}
            className={`transition-all duration-300 hover:scale-105 ${
              isLoading || !input.trim() 
                ? 'bg-gray-300' 
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Sending
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>🚀</span>
                Send
              </div>
            )}
          </Button>
        </form>
      </div>
      
      {/* Custom CSS */}
      <style jsx global>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.5s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        
        @keyframes sway {
          0%, 100% { transform: translateX(0px) rotate(0deg); }
          50% { transform: translateX(15px) rotate(3deg); }
        }
        
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(50px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(50px) rotate(-360deg); }
        }
        
        @keyframes orbit-reverse {
          0% { transform: rotate(0deg) translateX(60px) rotate(0deg); }
          100% { transform: rotate(-360deg) translateX(60px) rotate(360deg); }
        }
        
        @keyframes draw {
          0% { stroke-dasharray: 0, 1000; }
          100% { stroke-dasharray: 1000, 0; }
        }
        
        @keyframes dash {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 20; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-reverse {
          animation: float-reverse 5s ease-in-out infinite;
        }
        
        .animate-sway {
          animation: sway 4s ease-in-out infinite;
        }
        
        .animate-orbit {
          animation: orbit 15s linear infinite;
        }
        
        .animate-orbit-reverse {
          animation: orbit-reverse 12s linear infinite;
        }
        
        .animate-draw {
          animation: draw 8s ease-in-out infinite;
        }
        
        .animate-dash {
          animation: dash 3s linear infinite;
        }
      `}</style>
    </div>
  )
}