import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Analytics = ({ data }) => {
  const engagementData = [
    { month: 'Jan', engagement: 65, views: 2400 },
    { month: 'Feb', engagement: 72, views: 2800 },
    { month: 'Mar', engagement: 68, views: 3200 },
    { month: 'Apr', engagement: 75, views: 3800 },
    { month: 'May', engagement: 82, views: 4200 },
    { month: 'Jun', engagement: 78, views: 4600 },
  ]

  const contentPerformance = [
    { type: 'Video', posts: 45, engagement: 85 },
    { type: 'Image', posts: 78, engagement: 72 },
    { type: 'Text', posts: 32, engagement: 58 },
    { type: 'Link', posts: 23, engagement: 41 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
        <div className="flex space-x-2">
          <select className="glass-effect px-4 py-2 rounded-lg text-sm text-white bg-transparent border border-white/20">
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-sm text-gray-400 mb-2">Total Reach</h3>
          <p className="text-2xl font-bold text-white">{data.totalViews.toLocaleString()}</p>
          <p className="text-sm text-green-400 mt-1">↗ +12.5% from last month</p>
        </div>
        
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-sm text-gray-400 mb-2">Engagement Rate</h3>
          <p className="text-2xl font-bold text-white">{data.engagement.toFixed(1)}%</p>
          <p className="text-sm text-green-400 mt-1">↗ +3.2% from last month</p>
        </div>
        
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-sm text-gray-400 mb-2">Active Users</h3>
          <p className="text-2xl font-bold text-white">{data.activeUsers.toLocaleString()}</p>
          <p className="text-sm text-green-400 mt-1">↗ +8.1% from last month</p>
        </div>
        
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-sm text-gray-400 mb-2">Growth Rate</h3>
          <p className="text-2xl font-bold text-white">{data.growthRate}%</p>
          <p className="text-sm text-green-400 mt-1">↗ +5.7% from last month</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">Engagement Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="engagement" stroke="#3B82F6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">Content Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="type" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="engagement" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="glass-effect rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Top Performing Content</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-3 text-sm font-medium text-gray-400">Content</th>
                <th className="pb-3 text-sm font-medium text-gray-400">Type</th>
                <th className="pb-3 text-sm font-medium text-gray-400">Views</th>
                <th className="pb-3 text-sm font-medium text-gray-400">Engagement</th>
                <th className="pb-3 text-sm font-medium text-gray-400">Shares</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {[
                { title: 'AI Revolution in Social Media', type: 'Video', views: '12.5K', engagement: '8.4%', shares: '342' },
                { title: 'Future of Content Curation', type: 'Article', views: '9.8K', engagement: '6.7%', shares: '245' },
                { title: 'Community Building Tips', type: 'Infographic', views: '7.2K', engagement: '5.9%', shares: '189' },
                { title: 'Social Trends Analysis', type: 'Report', views: '5.6K', engagement: '4.2%', shares: '156' },
              ].map((item, index) => (
                <tr key={index} className="border-b border-white/5">
                  <td className="py-3 text-sm text-white">{item.title}</td>
                  <td className="py-3 text-sm text-gray-400">{item.type}</td>
                  <td className="py-3 text-sm text-white">{item.views}</td>
                  <td className="py-3 text-sm text-green-400">{item.engagement}</td>
                  <td className="py-3 text-sm text-blue-400">{item.shares}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Analytics