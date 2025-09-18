import React, { useState } from 'react'
import { Clock, TrendingUp, Users } from 'lucide-react'
import BetInput from './BetInput'

const MarketCard = ({ market, streamer, onPlaceBet, variant = 'active' }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [showBetInput, setShowBetInput] = useState(false)

  const timeRemaining = () => {
    const end = new Date(market.endTime)
    const now = new Date()
    const diff = end - now
    
    if (diff <= 0) return 'Ended'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const handleOptionClick = (option) => {
    if (market.status !== 'active') return
    setSelectedOption(option)
    setShowBetInput(true)
  }

  const handlePlaceBet = (amount) => {
    onPlaceBet(market.marketId, selectedOption, amount)
    setShowBetInput(false)
    setSelectedOption(null)
  }

  return (
    <div className={`card p-4 lg:p-6 transition-all ${variant === 'resolved' ? 'opacity-75' : 'hover:shadow-lg'}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 space-y-2 sm:space-y-0">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-lg flex-shrink-0">
            {streamer?.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text text-sm lg:text-base">
              {market.question}
            </h3>
            <p className="text-muted text-xs lg:text-sm">
              {streamer?.name} • {streamer?.game}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs lg:text-sm">
          {market.status === 'active' && (
            <div className="flex items-center space-x-1 text-muted">
              <Clock className="w-4 h-4" />
              <span>{timeRemaining()}</span>
            </div>
          )}
          {market.status === 'resolved' && (
            <div className="text-green-400 font-medium">
              Resolved: {market.winningOption}
            </div>
          )}
        </div>
      </div>

      {/* Market Stats */}
      <div className="flex items-center space-x-4 mb-4 text-xs lg:text-sm text-muted">
        <div className="flex items-center space-x-1">
          <TrendingUp className="w-4 h-4" />
          <span>{market.totalBets} {streamer?.tokenSymbol} total</span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="w-4 h-4" />
          <span>{Object.values(market.pool).reduce((a, b) => a + b, 0)} in pool</span>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2">
        {market.options.map((option) => {
          const poolAmount = market.pool[option] || 0
          const totalPool = Object.values(market.pool).reduce((a, b) => a + b, 0)
          const percentage = totalPool > 0 ? (poolAmount / totalPool * 100) : 50
          const odds = market.odds[option] || 1.0

          return (
            <button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={market.status !== 'active'}
              className={`w-full p-3 lg:p-4 rounded-lg border transition-all text-left relative overflow-hidden ${
                market.status !== 'active'
                  ? 'border-surface bg-surface/50 cursor-not-allowed'
                  : selectedOption === option
                  ? 'border-primary bg-primary/10'
                  : 'border-surface bg-surface hover:border-primary/50 hover:bg-surface/80'
              } ${market.winningOption === option ? 'border-green-500 bg-green-500/10' : ''}`}
            >
              {/* Background bar showing pool percentage */}
              <div 
                className="absolute inset-0 bg-primary/5"
                style={{ width: `${percentage}%` }}
              />
              
              <div className="relative flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-text mb-1">{option}</div>
                  <div className="text-xs lg:text-sm text-muted">
                    {poolAmount} {streamer?.tokenSymbol} ({percentage.toFixed(1)}%)
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-accent font-semibold">
                    {odds.toFixed(1)}x
                  </div>
                  <div className="text-xs text-muted">
                    odds
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Bet Input Modal */}
      {showBetInput && (
        <BetInput
          option={selectedOption}
          tokenSymbol={streamer?.tokenSymbol}
          odds={market.odds[selectedOption]}
          onPlaceBet={handlePlaceBet}
          onCancel={() => {
            setShowBetInput(false)
            setSelectedOption(null)
          }}
        />
      )}
    </div>
  )
}

export default MarketCard