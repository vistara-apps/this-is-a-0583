import React from 'react'
import StreamerCard from './StreamerCard'
import MarketCard from './MarketCard'
import { Search, Filter } from 'lucide-react'

const Streamers = ({ streamers, markets, onPlaceBet }) => {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [gameFilter, setGameFilter] = React.useState('all')

  const games = ['all', ...new Set(streamers.map(s => s.game))]
  
  const filteredStreamers = streamers.filter(streamer => {
    const matchesSearch = streamer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         streamer.game.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGame = gameFilter === 'all' || streamer.game === gameFilter
    return matchesSearch && matchesGame
  })

  const getStreamerMarkets = (streamerId) => {
    return markets.filter(m => m.streamerId === streamerId && m.status === 'active')
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-2xl lg:text-4xl font-bold text-text">
          Streamers & Markets
        </h1>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search streamers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input w-full pl-10"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
            <select
              value={gameFilter}
              onChange={(e) => setGameFilter(e.target.value)}
              className="input pl-10 pr-8 appearance-none bg-bg"
            >
              {games.map(game => (
                <option key={game} value={game}>
                  {game === 'all' ? 'All Games' : game}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Streamers Grid */}
      <div className="space-y-8">
        {filteredStreamers.map((streamer) => {
          const streamerMarkets = getStreamerMarkets(streamer.streamerId)
          
          return (
            <div key={streamer.streamerId} className="space-y-4">
              {/* Streamer Info */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-1">
                  <StreamerCard streamer={streamer} />
                </div>
                
                {/* Streamer Markets */}
                <div className="lg:col-span-2 space-y-4">
                  {streamerMarkets.length > 0 ? (
                    <>
                      <h3 className="text-lg font-semibold text-text">
                        Active Markets
                      </h3>
                      {streamerMarkets.map((market) => (
                        <MarketCard
                          key={market.marketId}
                          market={market}
                          streamer={streamer}
                          onPlaceBet={onPlaceBet}
                          variant="active"
                        />
                      ))}
                    </>
                  ) : (
                    <div className="card p-6 text-center">
                      <p className="text-muted">No active markets for this streamer</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredStreamers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted text-lg">No streamers found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

export default Streamers