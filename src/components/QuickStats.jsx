import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const QuickStats = ({ data }) => {
  const chartData = [
    { name: 'Engaged', value: 65, color: '#3b82f6' },
    { name: 'Passive', value: 25, color: '#8b5cf6' },
    { name: 'New', value: 10, color: '#10b981' }
  ]

  return (
    <div className="glass-effect rounded-xl p-6 border border-white/10">
      <h3 className="text-lg font-bold text-white mb-4">User Engagement</h3>
      
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="space-y-2 mt-4">
        {chartData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-300">{item.name}</span>
            </div>
            <span className="text-sm font-medium text-white">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default QuickStats