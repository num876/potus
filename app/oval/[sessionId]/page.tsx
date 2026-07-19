'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import TickerBar from '@/components/TickerBar';
import AdvisorsPanel from '@/components/AdvisorsPanel';
import PollTracker from '@/components/PollTracker';
import BriefingCard from '@/components/BriefingCard';
import DecisionPanel from '@/components/DecisionPanel';
import OvalOffice from '@/components/OvalOffice';
import GameOverScreen from '@/components/GameOverScreen';
import SaveLoadMenu from '@/components/SaveLoadMenu';
import { EPSTEIN_INITIAL_STATE } from '@/lib/game-state';
import { GameState } from '@/types/game';
import { processChoice, checkGameOver } from '@/lib/narrative-engine';

export default function OvalOfficePage() {
  const [state, setState] = useState<GameState>(EPSTEIN_INITIAL_STATE);
  const [history, setHistory] = useState<{ role: string; content: string }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isSaveMenuOpen, setIsSaveMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Hydration & Load Save Data
  useEffect(() => {
    const savedState = localStorage.getItem('potus_save_state');
    const savedHistory = localStorage.getItem('potus_save_history');
    if (savedState) {
      try { setState(JSON.parse(savedState)); } catch (e) {}
    }
    if (savedHistory) {
      try { setHistory(JSON.parse(savedHistory)); } catch (e) {}
    }
    setIsMounted(true);
  }, []);

  // Auto-Save whenever state or history changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('potus_save_state', JSON.stringify(state));
      localStorage.setItem('potus_save_history', JSON.stringify(history));
    }
  }, [state, history, isMounted]);

  // Audio Hook Implementation
  const playSound = useCallback((type: 'typing' | 'impact') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      if (type === 'typing') {
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(400, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.05);
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.05);
      } else {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(100, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(20, audioCtx.currentTime + 0.5);
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5);
      }
    } catch (e) {
      // Audio failed or blocked, ignore
    }
  }, []);

  // Auto-scroll to bottom when history updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    // Play typing sound on new history
    if (history.length > 0 && history[history.length - 1].role !== 'President' && isMounted) {
      playSound('typing');
    }
  }, [history, isMounted, playSound]);

  const handleRestart = () => {
    setState(EPSTEIN_INITIAL_STATE);
    setHistory([]);
    localStorage.removeItem('potus_save_state');
    localStorage.removeItem('potus_save_history');
  };

  const handleChoice = async (choiceId: string) => {
    setIsProcessing(true);
    const choice = state.choices.find(c => c.id === choiceId);

    // Show the player's decision in the history
    const newHistory = [...history, { role: 'President', content: choice?.label || choice?.text || '' }];
    setHistory(newHistory);

    // Small delay for dramatic effect
    await new Promise(r => setTimeout(r, 800));
    setErrorMsg(null);

    try {
      // Try the Claude API first
      const response = await fetch('/api/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state,
          playerChoice: choice?.label,
          messageHistory: newHistory.map(m => ({
            role: m.role === 'President' ? 'user' as const : 'assistant' as const,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error('API unavailable');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let rawResponse = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          rawResponse += decoder.decode(value, { stream: true });
        }
      }

      const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : rawResponse;
      const parsed = JSON.parse(jsonString);

      const nextHistory = [...newHistory, { role: 'narrator', content: parsed.narrative }];
      if (parsed.speakerLines) {
        parsed.speakerLines.forEach((line: { character: string; line: string }) => {
          nextHistory.push({ role: line.character, content: line.line });
        });
      }

      setHistory(nextHistory);
      setState(parsed.updatedState);
      if (choice?.risk === 'nuclear') playSound('impact');
    } catch {
      setErrorMsg("Generative AI bridge failed. Falling back to core routing engine...");
      // Fallback: use local narrative engine
      const result = processChoice(state, choiceId);

      const nextHistory = [...newHistory, { role: 'narrator', content: result.narrative }];
      result.speakerLines.forEach(line => {
        nextHistory.push({ role: line.character, content: line.line });
      });

      setHistory(nextHistory);

      const newState: GameState = {
        ...state,
        ...result.stateUpdates,
        ticker: result.ticker,
        choices: result.choices,
        approvalByGroup: {
          ...state.approvalByGroup,
          ...(result.stateUpdates.approvalByGroup || {}),
        },
        advisors: result.stateUpdates.advisors || state.advisors,
        foreignRelations: result.stateUpdates.foreignRelations || state.foreignRelations,
      };

      // Check game over conditions
      const endCheck = checkGameOver(newState);
      if (endCheck.gameOver) {
        newState.gameOver = true;
        newState.outcome = endCheck.outcome;
      }

      setState(newState);
      if (choice?.risk === 'nuclear') playSound('impact');
    }

    setIsProcessing(false);
  };

  if (!isMounted) return <div className="h-screen bg-background flex items-center justify-center font-mono text-secondary">LOADING CLASSIFIED DATA...</div>;

  if (state.gameOver) {
    return <GameOverScreen state={state} onRestart={handleRestart} />;
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background relative">
      {/* Save Load Menu Modal */}
      <SaveLoadMenu 
        isOpen={isSaveMenuOpen} 
        onClose={() => setIsSaveMenuOpen(false)}
        currentState={state}
        currentHistory={history}
        onLoad={(loadedState, loadedHistory) => {
          setState(loadedState);
          setHistory(loadedHistory);
        }}
      />

      {/* Top Right Floating Controls */}
      <div className="absolute top-4 right-4 z-40 flex flex-col items-end space-y-2 pointer-events-none">
        {errorMsg && (
          <div className="bg-alert/20 border border-alert text-alert font-mono text-xs p-3 shadow-lg pointer-events-auto">
            WARNING: {errorMsg}
          </div>
        )}
        <button 
          onClick={() => setIsSaveMenuOpen(true)}
          className="pointer-events-auto bg-surface border border-border px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-secondary hover:text-primary hover:border-accent transition-colors shadow-lg"
        >
          System Menu
        </button>
      </div>

      <TickerBar items={state.ticker} />

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Main Oval Office Area */}
        <OvalOffice state={state} narrativeHistory={history} scrollRef={scrollRef} />

        {/* Right Sidebar */}
        <div className="w-full md:w-80 flex flex-col shrink-0 overflow-y-auto border-t md:border-t-0 border-border">
          <AdvisorsPanel advisors={state.advisors} />
          <PollTracker state={state} />
          <BriefingCard activeFiles={state.activeFiles} />
        </div>
      </div>

      <DecisionPanel
        choices={state.choices}
        onSelect={handleChoice}
        disabled={isProcessing}
      />
    </div>
  );
}
