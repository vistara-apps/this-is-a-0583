import React from 'react'
import StreamerCard from './StreamerCard'
import MarketCard from './MarketCard'
import StatsCard from './StatsCard'
import { TrendingUp, Users, Target, Award } from 'lucide-react'

const Dashboard = ({ streamers, markets, userBets, onPlaceBet }) => {
  const activeMarkets = markets.filter(m => m.status === 'active')
  const liveStreamers = streamers.filter(s => s.isLive)
  const totalBetAmount = userBets.reduce((sum, bet) => sum + bet.amount, 0)
  const winningBets = userBets.filter(bet => bet.status === 'won')

  const stats = [
    {
      title: 'Active Markets',
      value: activeMarkets.length,
      icon: TrendingUp,
      color: 'text-primary'
    },
    {
      title: 'Live Streamers',
      value: liveStreamers.length,
      icon: Users,
      color: 'text-green-500'
    },
    {
      title: 'Total Bet',
      value: `${totalBetAmount} Tokens`,
      icon: Target,
      color: 'text-accent'
    },
    {
      title: 'Wins',
      value: winningBets.length,
      icon: Award,
      color: 'text-purple-500'
    }
  ]

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl lg:text-4xl font-bold text-text">
          Prediction Markets
        </h1>
        <p className="text-muted">
          Predict the next big win for your favorite streamers, gas-free.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Live Streamers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl lg:text-2xl font-semibold text-text">
            Live Streamers
          </h2>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted">Live</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveStreamers.map((streamer) => (
            <StreamerCard key={streamer.streamerId} streamer={streamer} />
          ))}
        </div>
      </div>

      {/* Active Markets */}
      <div className="space-y-4">
        <h2 className="text-xl lg:text-2xl font-semibold text-text">
          Hot Markets
        </h2>
        
        <div className="space-y-4">
          {activeMarkets.slice(0, 3).map((market) => {
            const streamer = streamers.find(s => s.streamerId === market.streamerId)
            return (
              <MarketCard
                key={market.marketId}
                market={market}
                streamer={streamer}
                onPlaceBet={onPlaceBet}
                variant="active"
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard