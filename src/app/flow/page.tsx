"use client"

import ToolNode from '@/components/app/ToolNode'
import { useEffect } from 'react'
import ReactFlow, { Background, Controls, useEdgesState, useNodesState, MarkerType } from 'reactflow'
import 'reactflow/dist/style.css'



const nodeTypes = {
  toolNode: ToolNode,
}

export default function FlowPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  useEffect(() => {
    const handleStorageChange = () => {
      const flowData = localStorage.getItem('currentFlowData')
      if (flowData) {
        try {
          const { nodes: newNodes, edges: newEdges } = JSON.parse(flowData)
          if (newNodes && Array.isArray(newNodes)) {
            setNodes(newNodes)
          }
          if (newEdges && Array.isArray(newEdges)) {
            setEdges(newEdges)
          }
        } catch (e) {
          console.error('Error parsing flow data:', e)
        }
      }
    }

    handleStorageChange() // Initial load
    
    // Listen for storage changes from other windows
    window.addEventListener('storage', handleStorageChange)
    
    // Poll for updates every 500ms for same-window updates
    const interval = setInterval(handleStorageChange, 500)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [setNodes, setEdges])

  return (
    <div className="w-full h-screen">
      <div className="absolute top-4 left-4 z-10 bg-white p-4 rounded shadow">
        <h1 className="text-xl font-bold">Flow Visualization</h1>
        <p className="text-sm text-gray-600">Real-time tool execution flow</p>
      </div>
      
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gradient-to-br from-gray-50 to-blue-50"
        defaultEdgeOptions={{
          animated: true,
          style: { strokeWidth: 4, stroke: '#3b82f6' },
          type: 'smoothstep',
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#3b82f6',
            width: 20,
            height: 20
          }
        }}
      >
        <Background />
        <Controls />

      </ReactFlow>
      
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        .react-flow__node {
          transition: all 0.3s ease;
        }
        
        .react-flow__edge {
          transition: all 0.3s ease;
        }
        
        .react-flow__edge.animated {
          stroke-dasharray: 5;
          animation: dash 1s linear infinite;
        }
        
        @keyframes dash {
          to {
            stroke-dashoffset: -10;
          }
        }
        
        @keyframes completion-sparkle {
          0%, 100% { 
            transform: rotate(0deg) scale(1);
            opacity: 0.4;
          }
          50% { 
            transform: rotate(180deg) scale(1.1);
            opacity: 0.8;
          }
        }
        
        .completion-sparkle {
          animation: completion-sparkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}