import React, { useEffect, useState } from 'react'

const NetworkVisualization = () => {
  const [nodes, setNodes] = useState([])
  const [connections, setConnections] = useState([])

  useEffect(() => {
    // Generate random network nodes
    const newNodes = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 400 + 50,
      y: Math.random() * 300 + 50,
      size: Math.random() * 8 + 4,
      color: ['bg-blue-400', 'bg-purple-400', 'bg-pink-400', 'bg-green-400'][Math.floor(Math.random() * 4)]
    }))
    
    // Generate connections between nodes
    const newConnections = []
    newNodes.forEach((node, i) => {
      if (i < newNodes.length - 1) {
        const nextNode = newNodes[i + 1]
        newConnections.push({
          from: node,
          to: nextNode,
          opacity: Math.random() * 0.6 + 0.2
        })
      }
    })
    
    setNodes(newNodes)
    setConnections(newConnections)
  }, [])

  return (
    <div className="glass-effect rounded-xl p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Network Visualization</h2>
        <div className="flex space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-xs text-gray-400">Users</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span className="text-xs text-gray-400">Content</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
            <span className="text-xs text-gray-400">Interactions</span>
          </div>
        </div>
      </div>
      
      <div className="relative h-80 bg-slate-900/50 rounded-lg overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {/* Render connections */}
          {connections.map((connection, i) => (
            <line
              key={i}
              x1={connection.from.x}
              y1={connection.from.y}
              x2={connection.to.x}
              y2={connection.to.y}
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              opacity={connection.opacity}
            />
          ))}
        </svg>
        
        {/* Render nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`absolute rounded-full ${node.color} animate-pulse cursor-pointer hover:scale-150 transition-transform`}
            style={{
              left: `${node.x}px`,
              top: `${node.y}px`,
              width: `${node.size}px`,
              height: `${node.size}px`,
              transform: 'translate(-50%, -50%)'
            }}
            title={`Node ${node.id}`}
          />
        ))}
        
        {/* Animated overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent animate-pulse"></div>
      </div>
      
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-blue-400">{nodes.length}</p>
          <p className="text-xs text-gray-400">Active Nodes</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-purple-400">{connections.length}</p>
          <p className="text-xs text-gray-400">Connections</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-green-400">94%</p>
          <p className="text-xs text-gray-400">Network Health</p>
        </div>
      </div>
    </div>
  )
}

export default NetworkVisualization