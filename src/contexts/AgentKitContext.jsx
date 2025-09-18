import React, { createContext, useContext, useState, useEffect } from 'react'

const AgentKitContext = createContext()

export const useAgentKit = () => {
  const context = useContext(AgentKitContext)
  if (!context) {
    throw new Error('useAgentKit must be used within an AgentKitProvider')
  }
  return context
}

export const AgentKitProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [smartAccount, setSmartAccount] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Mock AgentKit integration - in production this would use the actual SDK
  const connectWallet = async () => {
    setIsLoading(true)
    try {
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAccount = {
        address: '0x742d35Cc6634C0532925a3b8D0C23b08DD3c023B',
        chainId: 8453, // Base mainnet
        balance: '1.5' // ETH balance
      }
      
      setSmartAccount(mockAccount)
      setIsConnected(true)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setSmartAccount(null)
    setIsConnected(false)
  }

  const executeTransaction = async (type, params) => {
    if (!isConnected) {
      throw new Error('Wallet not connected')
    }

    setIsLoading(true)
    try {
      // Simulate transaction execution
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const txHash = '0x' + Math.random().toString(16).substr(2, 64)
      
      return {
        hash: txHash,
        status: 'success',
        gasUsed: '0' // Gasless transaction
      }
    } catch (error) {
      console.error('Transaction failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const getTokenDetails = async (tokenAddress) => {
    // Mock token details
    return {
      symbol: 'FNATIC',
      decimals: 18,
      balance: '1000.0'
    }
  }

  const value = {
    isConnected,
    smartAccount,
    isLoading,
    connectWallet,
    disconnectWallet,
    executeTransaction,
    getTokenDetails
  }

  return (
    <AgentKitContext.Provider value={value}>
      {children}
    </AgentKitContext.Provider>
  )
}