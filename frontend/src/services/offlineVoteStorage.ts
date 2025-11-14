interface OfflineVote {
  id: string;
  partyId: string;
  partyName: string;
  timestamp: string;
  voterHash: string;
  constituency: string;
  synced: boolean;
  voteHash?: string;
}

interface VotingSession {
  sessionId: string;
  startTime: string;
  endTime?: string;
  mode: 'online' | 'satellite';
  totalVotes: number;
}

class OfflineVoteStorage {
  private readonly STORAGE_KEY = 'votesafe_offline_votes';
  private readonly SESSION_KEY = 'votesafe_voting_session';

  // Store vote offline
  storeVote(vote: Omit<OfflineVote, 'id' | 'timestamp' | 'synced'>): OfflineVote {
    const offlineVote: OfflineVote = {
      id: this.generateVoteId(),
      timestamp: new Date().toISOString(),
      synced: false,
      ...vote
    };

    const existingVotes = this.getStoredVotes();
    const updatedVotes = [...existingVotes, offlineVote];
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedVotes));
    
    this.updateVotingSession();
    
    return offlineVote;
  }

  // Get all stored votes
  getStoredVotes(): OfflineVote[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error retrieving stored votes:', error);
      return [];
    }
  }

  // Get unsynced votes
  getUnsyncedVotes(): OfflineVote[] {
    return this.getStoredVotes().filter(vote => !vote.synced);
  }

  // Mark vote as synced
  markVoteAsSynced(voteId: string, voteHash?: string): void {
    const votes = this.getStoredVotes();
    const updatedVotes = votes.map(vote => 
      vote.id === voteId 
        ? { ...vote, synced: true, voteHash } 
        : vote
    );
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedVotes));
  }

  // Remove synced votes (cleanup)
  removeSyncedVotes(): void {
    const unsyncedVotes = this.getUnsyncedVotes();
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(unsyncedVotes));
  }

  // Clear all votes
  clearAllVotes(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.SESSION_KEY);
  }

  // Get voting statistics
  getVotingStats(): {
    totalVotes: number;
    syncedVotes: number;
    unsyncedVotes: number;
    lastVoteTime?: string;
  } {
    const votes = this.getStoredVotes();
    const syncedVotes = votes.filter(vote => vote.synced);
    const unsyncedVotes = votes.filter(vote => !vote.synced);
    
    return {
      totalVotes: votes.length,
      syncedVotes: syncedVotes.length,
      unsyncedVotes: unsyncedVotes.length,
      lastVoteTime: votes.length > 0 ? votes[votes.length - 1].timestamp : undefined
    };
  }

  // Session management
  startVotingSession(mode: 'online' | 'satellite'): VotingSession {
    const session: VotingSession = {
      sessionId: this.generateSessionId(),
      startTime: new Date().toISOString(),
      mode,
      totalVotes: 0
    };
    
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    return session;
  }

  getCurrentSession(): VotingSession | null {
    try {
      const stored = localStorage.getItem(this.SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error retrieving voting session:', error);
      return null;
    }
  }

  updateVotingSession(): void {
    const session = this.getCurrentSession();
    if (session) {
      const stats = this.getVotingStats();
      const updatedSession = {
        ...session,
        totalVotes: stats.totalVotes
      };
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(updatedSession));
    }
  }

  endVotingSession(): void {
    const session = this.getCurrentSession();
    if (session) {
      const endedSession = {
        ...session,
        endTime: new Date().toISOString()
      };
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(endedSession));
    }
  }

  // Sync votes to server
  async syncVotesToServer(): Promise<{
    success: boolean;
    syncedCount: number;
    errors: string[];
  }> {
    const unsyncedVotes = this.getUnsyncedVotes();
    
    if (unsyncedVotes.length === 0) {
      return { success: true, syncedCount: 0, errors: [] };
    }

    const errors: string[] = [];
    let syncedCount = 0;

    for (const vote of unsyncedVotes) {
      try {
        // Simulate API call to sync vote
        const response = await this.submitVoteToServer(vote);
        
        if (response.success) {
          this.markVoteAsSynced(vote.id, response.voteHash);
          syncedCount++;
        } else {
          errors.push(`Failed to sync vote ${vote.id}: ${response.error}`);
        }
      } catch (error) {
        errors.push(`Network error syncing vote ${vote.id}: ${error}`);
      }
    }

    return {
      success: errors.length === 0,
      syncedCount,
      errors
    };
  }

  // Simulate server submission
  private async submitVoteToServer(vote: OfflineVote): Promise<{
    success: boolean;
    voteHash?: string;
    error?: string;
  }> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    // Create a deterministic hash from vote data for consistent results
    const voteData = `${vote.id}-${vote.partyId}-${vote.timestamp}`;
    let hash = 0;
    for (let i = 0; i < voteData.length; i++) {
      const char = voteData.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    
    // Simulate success/failure (90% success rate)
    if (Math.random() > 0.1) {
      return {
        success: true,
        voteHash: '0x' + Math.abs(hash).toString(16).padStart(64, '0')
      };
    } else {
      return {
        success: false,
        error: 'Server error during vote submission'
      };
    }
  }

  // Generate unique IDs
  private generateVoteId(): string {
    return 'vote_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Check if we can store more votes (storage quota check)
  canStoreMoreVotes(): boolean {
    try {
      const testKey = 'storage_test';
      const testData = 'x'.repeat(1024); // 1KB test
      localStorage.setItem(testKey, testData);
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  // Get storage usage info
  getStorageInfo(): {
    used: number;
    available: number;
    percentage: number;
  } {
    let used = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length + key.length;
      }
    }
    
    // Most browsers limit localStorage to ~5-10MB
    const estimated = 5 * 1024 * 1024; // 5MB estimate
    
    return {
      used,
      available: estimated - used,
      percentage: (used / estimated) * 100
    };
  }
}

export default new OfflineVoteStorage();
