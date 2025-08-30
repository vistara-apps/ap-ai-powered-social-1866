import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ContentFeed from './components/ContentFeed'
import Analytics from './components/Analytics'
import NetworkMap from './components/NetworkMap'
import { mockData } from './data/mockData'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [data, setData] = useState(mockData)

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setData(prevData => ({
        ...prevData,
        analytics: {
          ...prevData.analytics,
          totalViews: prevData.analytics.totalViews + Math.floor(Math.random() * 10),
          engagement: Math.min(100, prevData.analytics.engagement + (Math.random() - 0.5) * 2)
        }
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleSearch = (query) => {
    setSearchQuery(query)
    // Filter content based on search query
    if (query) {
      const filteredPosts = mockData.posts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
      setData(prevData => ({
        ...prevData,
        posts: filteredPosts
      }))
    } else {
      setData(mockData)
    }
  }

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard data={data} />
      case 'content':
        return <ContentFeed posts={data.posts} searchQuery={searchQuery} />
      case 'analytics':
        return <Analytics data={data.analytics} />
      case 'network':
        return <NetworkMap />
      default:
        return <Dashboard data={data} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="flex-1 ml-64">
          <Header onSearch={handleSearch} />
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App