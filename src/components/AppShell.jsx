import React from 'react'
import { TrendingUp, Users, Trophy, Wallet, Menu, X } from 'lucide-react'
import { useAgentKit } from '../contexts/AgentKitContext'

const AppShell = ({ children, currentView, setCurrentView, user }) => {
  const { isConnected, smartAccount, connectWallet, disconnectWallet, isLoading } = useAgentKit()
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'streamers', label: 'Streamers', icon: Users },
    { id: 'mybets', label: 'My Bets', icon: Trophy },
  ]

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface transform transition-transform lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-bg">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text">StreamBet</span>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md text-muted hover:text-text"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id)
                    setIsSidebarOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                    currentView === item.id
                      ? 'bg-primary text-white'
                      : 'text-muted hover:text-text hover:bg-bg'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Wallet Connection */}
          <div className="p-4 border-t border-bg">
            {isConnected ? (
              <div className="space-y-3">
                <div className="p-3 bg-bg rounded-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-text">Connected</span>
                  </div>
                  <p className="text-xs text-muted font-mono">
                    {smartAccount?.address?.slice(0, 6)}...{smartAccount?.address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="w-full px-3 py-2 text-sm text-muted hover:text-text border border-surface rounded-md hover:bg-bg transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-md transition-colors disabled:opacity-50"
              >
                <Wallet className="w-4 h-4" />
                <span className="font-medium">
                  {isLoading ? 'Connecting...' : 'Connect Wallet'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-surface border-b border-bg">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-muted hover:text-text"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold text-text">StreamBet</span>
          <div className="w-9"></div>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default AppShell