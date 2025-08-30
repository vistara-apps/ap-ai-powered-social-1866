import React from 'react'
import { Clock, MessageCircle, Heart, Share2 } from 'lucide-react'

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'comment':
        return <MessageCircle className="w-4 h-4" />
      case 'like':
        return <Heart className="w-4 h-4" />
      case 'share':
        return <Share2 className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'comment':
        return 'text-blue-400'
      case 'like':
        return 'text-pink-400'
      case 'share':
        return 'text-green-400'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <div className="glass-effect rounded-xl p-6 border border-white/10">
      <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg bg-white/10 ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white">{activity.user}</p>
              <p className="text-xs text-gray-400 truncate">{activity.action}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors">
        View All Activity
      </button>
    </div>
  )
}

export default RecentActivity