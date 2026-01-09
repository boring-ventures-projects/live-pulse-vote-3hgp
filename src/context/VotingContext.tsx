import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Project {
  id: string;
  title: string;
  description: string;
  votes: number;
}

export interface VotingState {
  projects: Project[];
  isVotingActive: boolean;
  votingTimeLeft: number;
  totalVotes: number;
  winner: Project | null;
  isDemoMode: boolean;
  hasUserVoted: boolean;
  isDevelopmentMode: boolean;
  developmentTimeLeft: number;
}

interface VotingContextType {
  state: VotingState;
  startVoting: () => void;
  endVoting: () => void;
  vote: (projectId: string) => Promise<boolean>;
  resetVoting: () => void;
  toggleDemo: () => void;
  startDevelopment: () => void;
  playVoteSound: () => void;
  playTickSound: () => void;
  playWinnerSound: () => void;
}

const VotingContext = createContext<VotingContextType | undefined>(undefined);

const SESSION_ID = '550e8400-e29b-41d4-a716-446655440000';
const VOTING_DURATION = 5 * 60; // 5 minutes in seconds
const DEVELOPMENT_DURATION = 45 * 60; // 45 minutes in seconds

// Simple sound generation functions
const playBeep = (frequency: number, duration: number, volume: number = 0.1) => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.log('Audio not available');
  }
};

// Generate browser fingerprint for duplicate vote prevention
const generateFingerprint = () => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Browser fingerprint', 2, 2);
  }
  
  const fingerprint = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    canvas.toDataURL()
  ].join('|');
  
  return btoa(fingerprint).slice(0, 32);
};

export const VotingProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<VotingState>({
    projects: [],
    isVotingActive: false,
    votingTimeLeft: VOTING_DURATION,
    totalVotes: 0,
    winner: null,
    isDemoMode: false,
    hasUserVoted: localStorage.getItem('hasVoted') === 'true',
    isDevelopmentMode: false,
    developmentTimeLeft: DEVELOPMENT_DURATION,
  });

  const [demoInterval, setDemoInterval] = useState<NodeJS.Timeout | null>(null);

  // Load initial data and set up real-time subscriptions
  useEffect(() => {
    loadVotingSession();
    loadProjects();
    
    // Subscribe to real-time updates
    const sessionsChannel = supabase
      .channel('voting-sessions-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'voting_sessions'
      }, (payload) => {
        if (payload.new) {
          const session = payload.new as any;
          setState(prev => ({
            ...prev,
            isVotingActive: session.is_active,
            votingTimeLeft: session.voting_time_left,
            isDevelopmentMode: session.is_development_mode,
            developmentTimeLeft: session.development_time_left,
            isDemoMode: session.is_demo_mode,
          }));
        }
      })
      .subscribe();

    const projectsChannel = supabase
      .channel('projects-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'projects'
      }, () => {
        loadProjects();
      })
      .subscribe();

    const votesChannel = supabase
      .channel('votes-changes')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'votes'
      }, () => {
        loadProjects();
        playVoteSound();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(sessionsChannel);
      supabase.removeChannel(projectsChannel);
      supabase.removeChannel(votesChannel);
    };
  }, []);

  const loadVotingSession = async () => {
    const { data } = await supabase
      .from('voting_sessions')
      .select('*')
      .eq('id', SESSION_ID)
      .single();

    if (data) {
      setState(prev => ({
        ...prev,
        isVotingActive: data.is_active,
        votingTimeLeft: data.voting_time_left,
        isDevelopmentMode: data.is_development_mode,
        developmentTimeLeft: data.development_time_left,
        isDemoMode: data.is_demo_mode,
      }));
    }
  };

  const loadProjects = async () => {
    const { data: projects } = await supabase
      .from('projects')
      .select('*')
      .eq('session_id', SESSION_ID)
      .order('display_order');

    const { data: votes } = await supabase
      .from('votes')
      .select('project_id')
      .eq('session_id', SESSION_ID);

    if (projects && votes) {
      const projectsWithVotes = projects.map(project => ({
        id: project.id,
        title: project.title,
        description: project.description,
        votes: votes.filter(vote => vote.project_id === project.id).length,
      }));

      const totalVotes = votes.length;
      const sortedProjects = [...projectsWithVotes].sort((a, b) => b.votes - a.votes);
      const winner = sortedProjects[0]?.votes > 0 ? sortedProjects[0] : null;

      setState(prev => ({
        ...prev,
        projects: projectsWithVotes,
        totalVotes,
        winner,
      }));
    }
  };

  // Voting countdown timer
  useEffect(() => {
    if (state.isVotingActive && state.votingTimeLeft > 0) {
      const timer = setTimeout(async () => {
        const newTimeLeft = state.votingTimeLeft - 1;
        
        await supabase
          .from('voting_sessions')
          .update({ voting_time_left: newTimeLeft })
          .eq('id', SESSION_ID);

        // Play tick sound in last 10 seconds
        if (newTimeLeft <= 10 && newTimeLeft > 0) {
          playTickSound();
        }
      }, 1000);

      return () => clearTimeout(timer);
    } else if (state.isVotingActive && state.votingTimeLeft <= 0) {
      endVoting();
    }
  }, [state.isVotingActive, state.votingTimeLeft]);

  // Development countdown timer
  useEffect(() => {
    if (state.isDevelopmentMode && state.developmentTimeLeft > 0) {
      const timer = setTimeout(async () => {
        const newTimeLeft = state.developmentTimeLeft - 1;
        
        await supabase
          .from('voting_sessions')
          .update({ development_time_left: newTimeLeft })
          .eq('id', SESSION_ID);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (state.isDevelopmentMode && state.developmentTimeLeft <= 0) {
      (async () => {
        await supabase
          .from('voting_sessions')
          .update({ 
            is_development_mode: false,
            development_time_left: DEVELOPMENT_DURATION 
          })
          .eq('id', SESSION_ID);
      })();
    }
  }, [state.isDevelopmentMode, state.developmentTimeLeft]);

  // Demo mode interval
  useEffect(() => {
    if (state.isDemoMode && state.isVotingActive) {
      const interval = setInterval(async () => {
        if (state.projects.length > 0) {
          const randomProject = state.projects[Math.floor(Math.random() * state.projects.length)];
          await supabase
            .from('votes')
            .insert({
              session_id: SESSION_ID,
              project_id: randomProject.id,
              is_demo_vote: true,
              voter_fingerprint: 'demo-' + Date.now(),
            });
        }
      }, Math.random() * 1000 + 1000); // Random 1-2 seconds

      setDemoInterval(interval);
      return () => clearInterval(interval);
    } else if (demoInterval) {
      clearInterval(demoInterval);
      setDemoInterval(null);
    }
  }, [state.isDemoMode, state.isVotingActive, state.projects]);

  const startVoting = async () => {
    await supabase
      .from('voting_sessions')
      .update({
        is_active: true,
        voting_time_left: VOTING_DURATION,
        winner_project_id: null,
      })
      .eq('id', SESSION_ID);
  };

  const endVoting = async () => {
    if (state.totalVotes > 0) {
      playWinnerSound();
    }

    await supabase
      .from('voting_sessions')
      .update({
        is_active: false,
        winner_project_id: state.winner?.id || null,
      })
      .eq('id', SESSION_ID);
  };

  const vote = async (projectId: string): Promise<boolean> => {
    if (!state.isVotingActive || state.hasUserVoted) {
      return false;
    }

    const fingerprint = generateFingerprint();
    
    // Check if this fingerprint has already voted
    const { data: existingVotes } = await supabase
      .from('votes')
      .select('id')
      .eq('session_id', SESSION_ID)
      .eq('voter_fingerprint', fingerprint)
      .eq('is_demo_vote', false);

    if (existingVotes && existingVotes.length > 0) {
      return false;
    }

    const { error } = await supabase
      .from('votes')
      .insert({
        session_id: SESSION_ID,
        project_id: projectId,
        voter_fingerprint: fingerprint,
        is_demo_vote: false,
      });

    if (!error) {
      setState(prev => ({ ...prev, hasUserVoted: true }));
      localStorage.setItem('hasVoted', 'true');
      return true;
    }

    return false;
  };

  const resetVoting = async () => {
    // Delete all votes
    await supabase
      .from('votes')
      .delete()
      .eq('session_id', SESSION_ID);

    // Reset session
    await supabase
      .from('voting_sessions')
      .update({
        is_active: false,
        voting_time_left: VOTING_DURATION,
        development_time_left: DEVELOPMENT_DURATION,
        is_development_mode: false,
        is_demo_mode: false,
        winner_project_id: null,
      })
      .eq('id', SESSION_ID);

    setState(prev => ({
      ...prev,
      hasUserVoted: false,
    }));
    localStorage.removeItem('hasVoted');
  };

  const toggleDemo = async () => {
    await supabase
      .from('voting_sessions')
      .update({ is_demo_mode: !state.isDemoMode })
      .eq('id', SESSION_ID);
  };

  const startDevelopment = async () => {
    await supabase
      .from('voting_sessions')
      .update({
        is_development_mode: true,
        development_time_left: DEVELOPMENT_DURATION,
      })
      .eq('id', SESSION_ID);
  };

  const playVoteSound = () => {
    playBeep(800, 0.1, 0.05); // Short, pleasant beep
  };

  const playTickSound = () => {
    playBeep(600, 0.1, 0.03); // Lower, quieter tick
  };

  const playWinnerSound = () => {
    // Victory fanfare
    setTimeout(() => playBeep(523, 0.2, 0.1), 0); // C
    setTimeout(() => playBeep(659, 0.2, 0.1), 100); // E
    setTimeout(() => playBeep(784, 0.2, 0.1), 200); // G
    setTimeout(() => playBeep(1047, 0.4, 0.1), 300); // C
  };

  return (
    <VotingContext.Provider
      value={{
        state,
        startVoting,
        endVoting,
        vote,
        resetVoting,
        toggleDemo,
        startDevelopment,
        playVoteSound,
        playTickSound,
        playWinnerSound,
      }}
    >
      {children}
    </VotingContext.Provider>
  );
};

export const useVoting = () => {
  const context = useContext(VotingContext);
  if (context === undefined) {
    throw new Error('useVoting must be used within a VotingProvider');
  }
  return context;
};