"use client"
import { Handle, Position } from 'reactflow'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface ToolNodeProps {
  data: {
    label: string
    content: string
    tool?: {
      name: string
      id: string
      status: 'pending' | 'running' | 'completed' | 'failed'
      result: Record<string, unknown> | string | number | boolean | null
    }
    timestamp: string
    type: string
    nodeIndex?: number
  }
}

export default function ToolNode({ data }: ToolNodeProps) {
  const isFirstNode = !data.tool && data.type === 'text' && data.nodeIndex === 1
  const isMiddleText = !data.tool && data.type === 'text' && data.nodeIndex !== 1
  
  const getNodeStyle = () => {
    if (data.tool) {
      switch (data.tool.status) {
        case 'pending':
        case 'running':
          return {
            background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
            color: 'white',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
          }
        case 'completed':
          return {
            background: 'linear-gradient(45deg, #10b981, #059669)',
            color: 'white',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
            transform: 'scale(1.05)'
          }
        case 'failed':
          return {
            background: 'linear-gradient(45deg, #ef4444, #dc2626)',
            color: 'white',
            boxShadow: '0 0 10px rgba(239, 68, 68, 0.3)'
          }
      }
    }
    
    if (isFirstNode) {
      return {
        background: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
        color: 'white',
        boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)'
      }
    }
    
    switch (data.type) {
      case 'done':
        return {
          background: 'linear-gradient(45deg, #f3e5f5, #e1bee7)',
          color: '#7b1fa2',
          boxShadow: '0 0 15px rgba(123, 31, 162, 0.2)'
        }
      default:
        return { background: '#f5f5f5', color: '#333' }
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className="px-4 py-2 shadow-md rounded-md border-2 border-stone-400 relative"
            style={getNodeStyle()}
          >
            <Handle type="target" position={Position.Left} />
            
            {/* Animated rings for running tools */}
            {data.tool?.status === 'running' && (
              <>
                <div className="absolute inset-0 rounded-md border-2 border-cyan-400 animate-ping opacity-75"></div>
                <div className="absolute -inset-1 rounded-md border-2 border-cyan-300 animate-pulse opacity-50"></div>
                <div className="absolute -inset-2 rounded-md border border-cyan-200 animate-spin opacity-30" style={{animationDuration: '3s'}}></div>
              </>
            )}
            
            {/* Completion celebration effect */}
            {data.tool?.status === 'completed' && (
              <>
                <div className="absolute -inset-1 rounded-md border-2 border-green-400 animate-pulse opacity-60"></div>
                <div className="absolute -inset-2 rounded-md border border-green-300 completion-sparkle opacity-40"></div>
              </>
            )}
            
            {/* Special animation for starting node */}
            {isFirstNode && (
              <>
                <div className="absolute -inset-1 rounded-md border-2 border-purple-400 animate-pulse opacity-75"></div>
                <div className="absolute -inset-2 rounded-md border border-purple-300 animate-ping opacity-50"></div>
                <div className="absolute -inset-3 rounded-md border border-purple-200 animate-spin opacity-30" style={{animationDuration: '4s'}}></div>
              </>
            )}
            
            <div className="font-bold text-sm relative z-10">{data.label}</div>
            {data.tool && (
              <div className="text-xs opacity-80 relative z-10">
                Status: {data.tool.status}
                {data.tool.status === 'completed' && ' ✓'}
                {data.tool.status === 'failed' && ' ✗'}
              </div>
            )}
            {isFirstNode && (
              <div className="text-xs opacity-80 relative z-10">
                🚀 Starting Point
              </div>
            )}
            {isMiddleText && (
              <div className="text-xs opacity-80 relative z-10">
                📝 Text (Middle Point)
              </div>
            )}
            
            <Handle type="source" position={Position.Right} />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="max-w-xs">
            <p className="font-semibold">{data.label}</p>
            {data.content && (
              <p className="text-sm mt-1">{data.content}</p>
            )}
            {data.tool && (
              <div className="text-xs mt-2">
                <p>Tool ID: {data.tool.id}</p>
                <p>Status: {data.tool.status}</p>
                {data.tool.result && (
                  <p>Result: {JSON.stringify(data.tool.result)}</p>
                )}
              </div>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {new Date(data.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}