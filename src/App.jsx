import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import MyBets from './components/MyBets'
import Streamers from './components/Streamers'
import { mockData } from './data/mockData'
import { AgentKitProvider } from './contexts/AgentKitContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [user, setUser] = useState(null)
  const [streamers, setStreamers] = useState([])
  const [markets, setMarkets] = useState([])
  const [userBets, setUserBets] = useState([])

  useEffect(() => {
    // Initialize with mock data
    setStreamers(mockData.streamers)
    setMarkets(mockData.markets)
    setUser(mockData.user)
    setUserBets(mockData.userBets)
  }, [])

  const handlePlaceBet = (marketId, option, amount) => {
    const newBet = {
      betId: Date.now().toString(),
      userId: user?.userId,
      marketId,
      selectedOption: option,
      amount: parseFloat(amount),
      timestamp: new Date().toISOString(),
      status: 'active',
      payout: null
    }
    
    setUserBets(prev => [...prev, newBet])
    
    // Update market total bets
    setMarkets(prev => prev.map(market => 
      market.marketId === marketId 
        ? { ...market, totalBets: market.totalBets + parseFloat(amount) }
        : market
    ))
  }

  const handleClaimWinnings = (betId) => {
    setUserBets(prev => prev.map(bet => 
      bet.betId === betId 
        ? { ...bet, status: 'claimed' }
        : bet
    ))
  }

  return (
    <AgentKitProvider>
      <div className="min-h-screen bg-bg">
        <AppShell 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          user={user}
        >
          {currentView === 'dashboard' && (
            <Dashboard 
              streamers={streamers}
              markets={markets}
              userBets={userBets}
              onPlaceBet={handlePlaceBet}
            />
          )}
          {currentView === 'streamers' && (
            <Streamers 
              streamers={streamers}
              markets={markets}
              onPlaceBet={handlePlaceBet}
            />
          )}
          {currentView === 'mybets' && (
            <MyBets 
              userBets={userBets}
              markets={markets}
              streamers={streamers}
              onClaimWinnings={handleClaimWinnings}
            />
          )}
        </AppShell>
      </div>
    </AgentKitProvider>
  )
}

export default App