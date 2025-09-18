import React from 'react'
import { Trophy, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

const MyBets = ({ userBets, markets, streamers, onClaimWinnings }) => {
  const [filter, setFilter] = React.useState('all')

  const filteredBets = userBets.filter(bet => {
    if (filter === 'all') return true
    return bet.status === filter
  })

  const getBetDetails = (bet) => {
    const market = markets.find(m => m.marketId === bet.marketId)
    const streamer = streamers.find(s => s.streamerId === market?.streamerId)
    return { market, streamer }
  }

  const getStatusInfo = (bet, market) => {
    switch (bet.status) {
      case 'active':
        return {
          icon: Clock,
          color: 'text-blue-500',
          bg: 'bg-blue-500/20',
          label: 'Active'
        }
      case 'won':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bg: 'bg-green-500/20',
          label: 'Won'
        }
      case 'lost':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bg: 'bg-red-500/20',
          label: 'Lost'
        }
      case 'claimed':
        return {
          icon: Trophy,
          color: 'text-yellow-500',
          bg: 'bg-yellow-500/20',
          label: 'Claimed'
        }
      default:
        return {
          icon: Clock,
          color: 'text-muted',
          bg: 'bg-surface',
          label: 'Unknown'
        }
    }
  }

  const filters = [
    { value: 'all', label: 'All Bets' },
    { value: 'active', label: 'Active' },
    { value: 'won', label: 'Won' },
    { value: 'lost', label: 'Lost' },
    { value: 'claimed', label: 'Claimed' }
  ]

  const totalWinnings = userBets
    .filter(bet => bet.status === 'won' || bet.status === 'claimed')
    .reduce((sum, bet) => sum + (bet.payout || 0), 0)

  const totalBetAmount = userBets.reduce((sum, bet) => sum + bet.amount, 0)

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-2xl lg:text-4xl font-bold text-text">
          My Bets
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-4">
            <div className="text-sm text-muted mb-1">Total Bets</div>
            <div className="text-lg font-bold text-text">{userBets.length}</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-muted mb-1">Amount Bet</div>
            <div className="text-lg font-bold text-text">{totalBetAmount}</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-muted mb-1">Total Winnings</div>
            <div className="text-lg font-bold text-green-500">{totalWinnings.toFixed(2)}</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-muted mb-1">Win Rate</div>
            <div className="text-lg font-bold text-text">
              {userBets.length > 0 ? ((userBets.filter(b => b.status === 'won' || b.status === 'claimed').length / userBets.length) * 100).toFixed(0) : 0}%
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filterOption) => (
            <button
              key={filterOption.value}
              onClick={() => setFilter(filterOption.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === filterOption.value
                  ? 'bg-primary text-white'
                  : 'bg-surface text-muted hover:text-text hover:bg-surface/80'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bets List */}
      <div className="space-y-4">
        {filteredBets.length > 0 ? (
          filteredBets.map((bet) => {
            const { market, streamer } = getBetDetails(bet)
            if (!market || !streamer) return null

            const statusInfo = getStatusInfo(bet, market)
            const StatusIcon = statusInfo.icon

            return (
              <div key={bet.betId} className="card p-4 lg:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  {/* Bet Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                          {streamer.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-text text-sm lg:text-base">
                            {market.question}
                          </h3>
                          <p className="text-muted text-xs lg:text-sm">
                            {streamer.name} • {streamer.game}
                          </p>
                        </div>
                      </div>
                      
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs ${statusInfo.bg} ${statusInfo.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        <span>{statusInfo.label}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted">Bet On</div>
                        <div className="font-medium text-text">{bet.selectedOption}</div>
                      </div>
                      <div>
                        <div className="text-muted">Amount</div>
                        <div className="font-medium text-text">{bet.amount} {streamer.tokenSymbol}</div>
                      </div>
                      <div>
                        <div className="text-muted">Odds</div>
                        <div className="font-medium text-accent">{market.odds[bet.selectedOption]}x</div>
                      </div>
                      <div>
                        <div className="text-muted">
                          {bet.status === 'won' || bet.status === 'claimed' ? 'Payout' : 'Potential'}
                        </div>
                        <div className={`font-medium ${bet.status === 'won' || bet.status === 'claimed' ? 'text-green-500' : 'text-text'}`}>
                          {bet.payout || (bet.amount * market.odds[bet.selectedOption]).toFixed(2)} {streamer.tokenSymbol}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-muted">
                      Placed {new Date(bet.timestamp).toLocaleDateString()} at {new Date(bet.timestamp).toLocaleTimeString()}
                    </div>
                  </div>

                  {/* Actions */}
                  {bet.status === 'won' && (
                    <div className="lg:ml-6">
                      <button
                        onClick={() => onClaimWinnings(bet.betId)}
                        className="w-full lg:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Claim Winnings</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-12">
            <TrendingUp className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No bets found</h3>
            <p className="text-muted">
              {filter === 'all' 
                ? "You haven't placed any bets yet. Check out the active markets!"
                : `No ${filter} bets found. Try a different filter.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBets