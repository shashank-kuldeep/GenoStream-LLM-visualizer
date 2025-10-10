"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState, useEffect, useRef, useCallback } from "react"
import ReactFlow, { Node, Edge, addEdge, useNodesState, useEdgesState } from 'reactflow'
import 'reactflow/dist/style.css'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from 'next/link'
import { makeChatRequest } from "../helper/chat.request"
import ToolNode from "@/components/app/Toolnode"

const formSchema = z.object({
  message: z.string().min(2, {
    message: "Message must be at least 2 characters.",
  }),
})
const nodeTypes = {
  toolNode: ToolNode,
}

const initialNodes: Node[] = []
const initialEdges: Edge[] = []

export default function FormDemo() {
  const [response, setResponse] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const responseRef = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const nodeCounter = useRef(0)
  const edgeCounter = useRef(0)
  const currentToolId = useRef<string | null>(null)
  const currentNodeId = useRef<string | null>(null)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  })
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight
    }
  }, [response])

  const onConnect = useCallback((params: Parameters<typeof addEdge>[0]) => setEdges((eds) => addEdge(params, eds)), [setEdges])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setResponse('')

    nodeCounter.current = 0
    edgeCounter.current = 0
    currentToolId.current = null
    currentNodeId.current = null
    

    setNodes([])
    setEdges([])
    localStorage.removeItem('flowData')
    
    await makeChatRequest(values.message, (data) => {
      // Add text content to response
      if (data.type === 'text' && data.content) {
        setResponse(prev => prev + data.content)
      }
      
      // Check if we need a new node (tool changed or different type)
      const toolKey = data.tool?.id || data.type
      if (currentToolId.current !== toolKey) {
        const nodeId = `node-${nodeCounter.current++}`
        currentToolId.current = toolKey
        currentNodeId.current = nodeId
        
        // Create new flow node with sine wave positioning
        const x = nodeCounter.current * 300
        const y = 200 + Math.sin(nodeCounter.current * 0.5) * 150
        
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
            nodeIndex: nodeCounter.current
          }
        }
        
        setNodes(prev => {
          const newNodes = [...prev, newNode]
          
          // Connect to previous node
          if (nodeCounter.current > 1) {
            const prevNodeId = `node-${nodeCounter.current - 2}`
            const newEdge: Edge = {
              id: `edge-${edgeCounter.current++}`,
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
            setEdges(currentEdges => {
              const newEdges = [...currentEdges, newEdge]
              // Sync with flow page using current state
              localStorage.setItem('flowData', JSON.stringify({ nodes: newNodes, edges: newEdges }))
              return newEdges
            })
          } else {
            // First node, sync with current edges
            setEdges(currentEdges => {
              localStorage.setItem('flowData', JSON.stringify({ nodes: newNodes, edges: currentEdges }))
              return currentEdges
            })
          }
          
          return newNodes
        })
      } else {
        // Update existing node content
        if (currentNodeId.current) {
          setNodes(prev => {
            const updatedNodes = prev.map(node => 
              node.id === currentNodeId.current 
                ? {
                    ...node,
                    data: {
                      ...node.data,
                      content: node.data.content + (data.content || ''),
                      tool: data.tool || node.data.tool,
                      timestamp: data.timestamp
                    }
                  }
                : node
            )
            // Sync with flow page using current edges
            setEdges(currentEdges => {
              localStorage.setItem('flowData', JSON.stringify({ nodes: updatedNodes, edges: currentEdges }))
              return currentEdges
            })
            return updatedNodes
          })
        }
      }
    })
    
    setIsLoading(false)
  }
  
  function getNodeColor(type: string) {
    switch (type) {
      case 'text': return '#e3f2fd'
      case 'tool_call': return '#fff3e0'
      case 'tool_result': return '#e8f5e8'
      case 'error': return '#ffebee'
      case 'done': return '#f3e5f5'
      default: return '#f5f5f5'
    }
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Input placeholder="Type your message..." {...field} />
              </FormControl>
              <FormDescription>
                Enter the message you want to send to the llm server
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Submit'}
          </Button>
          <Link href="/flow" target="_blank">
            <Button type="button" variant="outline">
              Open Flow View
            </Button>
          </Link>
        </div>
      </form>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {response && (
          <div className="p-4 bg-gray-100 rounded">
            <h3 className="font-semibold mb-2">Text Response:</h3>
            <div 
              ref={responseRef}
              className="h-40 overflow-y-auto bg-white p-3 rounded border whitespace-pre-wrap"
            >
              {response}
            </div>
          </div>
        )}
        
        {nodes.length > 0 && (
          <div className="p-4 bg-gray-100 rounded">
            <h3 className="font-semibold mb-2">Flow Visualization:</h3>
            <div className="h-40 bg-white rounded border">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
              />
            </div>
          </div>
        )}
      </div>
    </Form>
  )
}