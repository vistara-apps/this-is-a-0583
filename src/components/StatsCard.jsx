import React from 'react'

const StatsCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="card p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted mb-1">{title}</p>
          <p className="text-lg lg:text-2xl font-bold text-text">{value}</p>
        </div>
        <div className={`p-2 lg:p-3 rounded-lg bg-opacity-20 ${color === 'text-primary' ? 'bg-primary' : color === 'text-green-500' ? 'bg-green-500' : color === 'text-accent' ? 'bg-yellow-500' : 'bg-purple-500'}`}>
          <Icon className={`w-5 h-5 lg:w-6 lg:h-6 ${color}`} />
        </div>
      </div>
    </div>
  )
}

export default StatsCard