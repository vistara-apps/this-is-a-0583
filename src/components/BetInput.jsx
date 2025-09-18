import React, { useState } from 'react'
import { X, TrendingUp } from 'lucide-react'
import { useAgentKit } from '../contexts/AgentKitContext'

const BetInput = ({ option, tokenSymbol, odds, onPlaceBet, onCancel }) => {
  const [amount, setAmount] = useState('')
  const [isPlacing, setIsPlacing] = useState(false)
  const { isConnected, executeTransaction } = useAgentKit()

  const potentialPayout = amount ? (parseFloat(amount) * odds).toFixed(2) : '0'

  const handlePlaceBet = async () => {
    if (!amount || parseFloat(amount) <= 0 || !isConnected) return

    setIsPlacing(true)
    try {
      // Execute gasless transaction via AgentKit
      await executeTransaction('transfer', {
        amount: amount,
        token: tokenSymbol
      })
      
      onPlaceBet(amount)
    } catch (error) {
      console.error('Failed to place bet:', error)
      // In a real app, show error message to user
    } finally {
      setIsPlacing(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Place Bet</h3>
          <button
            onClick={onCancel}
            className="p-1 text-muted hover:text-text"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bet Details */}
        <div className="space-y-4 mb-6">
          <div className="p-3 bg-bg rounded-lg">
            <div className="text-sm text-muted mb-1">Betting on</div>
            <div className="font-medium text-text">{option}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-bg rounded-lg">
              <div className="text-sm text-muted mb-1">Odds</div>
              <div className="font-semibold text-accent">{odds}x</div>
            </div>
            <div className="p-3 bg-bg rounded-lg">
              <div className="text-sm text-muted mb-1">Token</div>
              <div className="font-semibold text-text">{tokenSymbol}</div>
            </div>
          </div>
        </div>

        {/* Amount Input */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-muted mb-2">
              Bet Amount
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="input w-full pr-16"
                min="0"
                step="0.1"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted">
                {tokenSymbol}
              </div>
            </div>
          </div>

          {amount && (
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-primary">
                  <TrendingUp className="w-4 h-4" />
                  <span>Potential Payout</span>
                </div>
                <div className="font-semibold text-primary">
                  {potentialPayout} {tokenSymbol}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[10, 25, 50, 100].map((quickAmount) => (
            <button
              key={quickAmount}
              onClick={() => setAmount(quickAmount.toString())}
              className="py-2 px-3 text-sm bg-bg hover:bg-primary/20 text-muted hover:text-primary rounded-md transition-colors"
            >
              {quickAmount}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-4 bg-bg hover:bg-bg/80 text-muted rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handlePlaceBet}
            disabled={!amount || parseFloat(amount) <= 0 || !isConnected || isPlacing}
            className="flex-1 py-3 px-4 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlacing ? 'Placing...' : 'Place Bet'}
          </button>
        </div>

        {!isConnected && (
          <p className="text-sm text-muted text-center mt-3">
            Connect your wallet to place bets
          </p>
        )}
      </div>
    </div>
  )
}

export default BetInput