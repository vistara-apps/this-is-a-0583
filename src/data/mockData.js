export const mockData = {
  user: {
    userId: 'user_123',
    farcasterId: 'streambet_user',
    smartAccountAddress: '0x742d35Cc6634C0532925a3b8D0C23b08DD3c023B',
    creatorTokensHeld: {
      'FNATIC': 1000,
      'TSM': 500,
      'NINJA': 750
    }
  },

  streamers: [
    {
      streamerId: 'streamer_1',
      name: 'NinjaGaming',
      game: 'Fortnite',
      creatorTokenAddress: '0x1234...5678',
      tokenSymbol: 'NINJA',
      socialLinks: {
        twitch: 'https://twitch.tv/ninja',
        twitter: 'https://twitter.com/ninja'
      },
      avatar: '🥷',
      isLive: true,
      viewers: 45280,
      recentPerformance: {
        wins: 3,
        top10: 7,
        kills: 28,
        winRate: 0.3
      }
    },
    {
      streamerId: 'streamer_2',
      name: 'TSM_Myth',
      game: 'Apex Legends',
      creatorTokenAddress: '0x5678...9012',
      tokenSymbol: 'TSM',
      socialLinks: {
        twitch: 'https://twitch.tv/myth',
        twitter: 'https://twitter.com/myth'
      },
      avatar: '⚡',
      isLive: true,
      viewers: 32150,
      recentPerformance: {
        wins: 5,
        top3: 8,
        kills: 42,
        winRate: 0.5
      }
    },
    {
      streamerId: 'streamer_3',
      name: 'Fnatic_Boaster',
      game: 'Valorant',
      creatorTokenAddress: '0x9012...3456',
      tokenSymbol: 'FNATIC',
      socialLinks: {
        twitch: 'https://twitch.tv/boaster',
        twitter: 'https://twitter.com/boaster'
      },
      avatar: '🦁',
      isLive: false,
      viewers: 0,
      recentPerformance: {
        wins: 8,
        rounds: 15,
        kills: 35,
        winRate: 0.53
      }
    }
  ],

  markets: [
    {
      marketId: 'market_1',
      streamerId: 'streamer_1',
      question: 'Will NinjaGaming get a Victory Royale in the next game?',
      options: ['Yes', 'No'],
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
      status: 'active',
      winningOption: null,
      totalBets: 2450,
      odds: {
        'Yes': 2.1,
        'No': 1.8
      },
      pool: {
        'Yes': 1200,
        'No': 1250
      }
    },
    {
      marketId: 'market_2',
      streamerId: 'streamer_2',
      question: 'Will TSM_Myth finish Top 3 in the next ranked match?',
      options: ['Yes', 'No'],
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 2700000).toISOString(), // 45 minutes from now
      status: 'active',
      winningOption: null,
      totalBets: 1890,
      odds: {
        'Yes': 1.9,
        'No': 1.9
      },
      pool: {
        'Yes': 945,
        'No': 945
      }
    },
    {
      marketId: 'market_3',
      streamerId: 'streamer_3',
      question: 'Will Fnatic_Boaster score 20+ kills in the next competitive match?',
      options: ['Yes', 'No'],
      startTime: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
      endTime: new Date(Date.now() + 1800000).toISOString(), // 30 minutes from now
      status: 'active',
      winningOption: null,
      totalBets: 3200,
      odds: {
        'Yes': 2.5,
        'No': 1.5
      },
      pool: {
        'Yes': 1000,
        'No': 2200
      }
    },
    {
      marketId: 'market_4',
      streamerId: 'streamer_1',
      question: 'Did NinjaGaming get 10+ eliminations in the last game?',
      options: ['Yes', 'No'],
      startTime: new Date(Date.now() - 3600000).toISOString(),
      endTime: new Date(Date.now() - 300000).toISOString(),
      status: 'resolved',
      winningOption: 'Yes',
      totalBets: 1500,
      odds: {
        'Yes': 1.8,
        'No': 2.0
      },
      pool: {
        'Yes': 800,
        'No': 700
      }
    }
  ],

  userBets: [
    {
      betId: 'bet_1',
      userId: 'user_123',
      marketId: 'market_1',
      selectedOption: 'Yes',
      amount: 100,
      timestamp: new Date(Date.now() - 900000).toISOString(),
      status: 'active',
      payout: null
    },
    {
      betId: 'bet_2',
      userId: 'user_123',
      marketId: 'market_4',
      selectedOption: 'Yes',
      amount: 50,
      timestamp: new Date(Date.now() - 3000000).toISOString(),
      status: 'won',
      payout: 90 // 50 * 1.8 odds
    },
    {
      betId: 'bet_3',
      userId: 'user_123',
      marketId: 'market_2',
      selectedOption: 'No',
      amount: 75,
      timestamp: new Date(Date.now() - 600000).toISOString(),
      status: 'active',
      payout: null
    }
  ]
}