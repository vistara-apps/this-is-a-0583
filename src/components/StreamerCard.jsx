import React from 'react'
import { Eye, TrendingUp } from 'lucide-react'

const StreamerCard = ({ streamer }) => {
  const formatViewers = (count) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K'
    }
    return count.toString()
  }

  return (
    <div className="card p-4 hover:bg-surface/80 transition-colors cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-2xl">
            {streamer.avatar}
          </div>
          <div>
            <h3 className="font-semibold text-text group-hover:text-primary transition-colors">
              {streamer.name}
            </h3>
            <p className="text-sm text-muted">{streamer.game}</p>
          </div>
        </div>
        
        {streamer.isLive && (
          <div className="flex items-center space-x-1 bg-red-500/20 text-red-400 px-2 py-1 rounded-md text-xs">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
            <span>LIVE</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        {streamer.isLive && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-muted">
              <Eye className="w-4 h-4" />
              <span>{formatViewers(streamer.viewers)} viewers</span>
            </div>
            <div className="text-accent font-medium">
              {streamer.tokenSymbol}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-bg rounded-md p-2">
            <div className="text-muted">Win Rate</div>
            <div className="text-text font-semibold">
              {(streamer.recentPerformance.winRate * 100).toFixed(0)}%
            </div>
          </div>
          <div className="bg-bg rounded-md p-2">
            <div className="text-muted">Recent Wins</div>
            <div className="text-text font-semibold">
              {streamer.recentPerformance.wins}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreamerCard