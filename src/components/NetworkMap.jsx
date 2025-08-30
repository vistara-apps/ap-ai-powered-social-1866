import React, { useState, useEffect } from 'react'
import { Search, Filter, Users, MessageCircle, TrendingUp } from 'lucide-react'

const NetworkMap = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  const networkNodes = [
    { id: 1, name: 'Tech Enthusiasts', type: 'community', members: 1247, connections: 23, activity: 'high' },
    { id: 2, name: 'AI Researchers', type: 'community', members: 892, connections: 18, activity: 'medium' },
    { id: 3, name: 'John Smith', type: 'influencer', followers: 12500, connections: 45, activity: 'high' },
    { id: 4, name: 'Sarah Johnson', type: 'creator', followers: 8300, connections: 32, activity: 'high' },
    { id: 5, name: 'Design Collective', type: 'community', members: 2100, connections: 67, activity: 'medium' },
    { id: 6, name: 'Mike Chen', type: 'expert', followers: 5400, connections: 28, activity: 'low' },
  ]

  const getNodeColor = (type) => {
    switch (type) {
      case 'community': return 'bg-blue-500'
      case 'influencer': return 'bg-purple-500'
      case 'creator': return 'bg-pink-500'
      case 'expert': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getActivityColor = (activity) => {
    switch (activity) {
      case 'high': return 'text-green-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const filteredNodes = networkNodes.filter(node => {
    const matchesSearch = node.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = activeFilter === 'all' || node.type === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Network Map</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search network..."
              className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex space-x-2">
            {['all', 'community', 'influencer', 'creator', 'expert'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  activeFilter === filter
                    ? 'bg-blue-500 text-white'
                    : 'glass-effect text-gray-400 hover:text-white'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Network Visualization */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Interactive Network Canvas */}
          <div className="lg:col-span-2">
            <div className="relative h-96 bg-slate-900/50 rounded-lg overflow-hidden">
              <svg className="absolute inset-0 w-full h-full">
                {/* Background grid */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#374151" strokeWidth="1" opacity="0.3"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Network connections */}
                {filteredNodes.map((node, i) => (
                  filteredNodes.slice(i + 1).map((targetNode, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={100 + (i % 4) * 120}
                      y1={80 + Math.floor(i / 4) * 100}
                      x2={100 + ((i + j + 1) % 4) * 120}
                      y2={80 + Math.floor((i + j + 1) / 4) * 100}
                      stroke="rgba(59, 130, 246, 0.3)"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  ))
                ))}
              </svg>
              
              {/* Network nodes */}
              {filteredNodes.map((node, index) => (
                <div
                  key={node.id}
                  className="absolute group cursor-pointer"
                  style={{
                    left: `${100 + (index % 4) * 120}px`,
                    top: `${80 + Math.floor(index / 4) * 100}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className={`w-12 h-12 ${getNodeColor(node.type)} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    {node.type === 'community' ? (
                      <Users className="w-6 h-6 text-white" />
                    ) : (
                      <div className="w-8 h-8 bg-white rounded-full"></div>
                    )}
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="glass-effect rounded-lg p-3 text-xs whitespace-nowrap border border-white/20">
                      <p className="font-medium text-white">{node.name}</p>
                      <p className="text-gray-400">{node.type}</p>
                      <p className="text-gray-400">
                        {node.members ? `${node.members} members` : `${node.followers} followers`}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Network Stats */}
          <div className="space-y-4">
            <div className="glass-effect rounded-lg p-4 border border-white/10">
              <h3 className="font-medium text-white mb-3">Network Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Total Nodes</span>
                  <span className="text-sm text-white">{filteredNodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Active Connections</span>
                  <span className="text-sm text-white">247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Network Density</span>
                  <span className="text-sm text-green-400">78%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Clustering Coefficient</span>
                  <span className="text-sm text-blue-400">0.65</span>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-lg p-4 border border-white/10">
              <h3 className="font-medium text-white mb-3">Top Influencers</h3>
              <div className="space-y-2">
                {filteredNodes
                  .filter(node => node.type === 'influencer' || node.type === 'creator')
                  .slice(0, 3)
                  .map((node, index) => (
                    <div key={node.id} className="flex items-center space-x-3">
                      <div className={`w-6 h-6 ${getNodeColor(node.type)} rounded-full`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{node.name}</p>
                        <p className="text-xs text-gray-400">{node.followers} followers</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Network Nodes List */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Network Nodes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNodes.map((node) => (
            <div key={node.id} className="glass-effect rounded-lg p-4 border border-white/10 card-hover">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 ${getNodeColor(node.type)} rounded-full flex items-center justify-center`}>
                  {node.type === 'community' ? (
                    <Users className="w-5 h-5 text-white" />
                  ) : (
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-white">{node.name}</h4>
                  <p className="text-xs text-gray-400 capitalize">{node.type}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {node.members ? 'Members' : 'Followers'}
                  </span>
                  <span className="text-white">
                    {node.members || node.followers}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Connections</span>
                  <span className="text-white">{node.connections}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Activity</span>
                  <span className={`capitalize ${getActivityColor(node.activity)}`}>
                    {node.activity}
                  </span>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-blue-500/20 text-blue-400 text-xs py-2 rounded border border-blue-500/30 hover:bg-blue-500/30 transition-colors">
                  Connect
                </button>
                <button className="px-3 py-2 glass-effect rounded border border-white/20 hover:bg-white/10 transition-colors">
                  <MessageCircle className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NetworkMap