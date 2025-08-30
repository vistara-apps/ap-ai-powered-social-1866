import React, { useState } from 'react'
import { Search, Bell, MessageCircle, Plus } from 'lucide-react'

const Header = ({ onSearch }) => {
  const [searchValue, setSearchValue] = useState('')

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchValue(value)
    onSearch(value)
  }

  return (
    <header className="glass-effect border-b border-white/10 p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchValue}
              onChange={handleSearchChange}
              placeholder="Search content, users, or topics..."
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="glass-effect p-2 rounded-lg hover:bg-white/10 transition-colors">
            <Plus className="w-5 h-5 text-gray-300" />
          </button>
          
          <button className="glass-effect p-2 rounded-lg hover:bg-white/10 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="glass-effect p-2 rounded-lg hover:bg-white/10 transition-colors">
            <MessageCircle className="w-5 h-5 text-gray-300" />
          </button>
          
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>
      </div>
    </header>
  )
}

export default Header