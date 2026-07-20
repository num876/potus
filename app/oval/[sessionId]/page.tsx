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

type MobileTab = 'narrative' | 'intel';

export default function OvalOfficePage() {
  const [state, setState] = useState<GameState>(EPSTEIN_INITIAL_STATE);
  const [history, setHistory] = useState<{ role: string; content: string }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isSaveMenuOpen, setIsSaveMenuOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('narrative');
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
    if (history.length > 0 && history[history.length - 1].role !== 'President' && isMounted) {
      playSound('typing');
    }
  }, [history, isMounted, playSound]);

  // Switch to narrative tab when a new message arrives
  useEffect(() => {
    if (history.length > 0) {
      setMobileTab('narrative');
    }
  }, [history.length]);

  const handleRestart = () => {
    setState(EPSTEIN_INITIAL_STATE);
    setHistory([]);
    localStorage.removeItem('potus_save_state');
    localStorage.removeItem('potus_save_history');
  };

  const handleChoice = async (choiceId: string) => {
    setIsProcessing(true);
    setMobileTab('narrative');
    const choice = state.choices.find(c => c.id === choiceId);

    const newHistory = [...history, { role: 'President', content: choice?.label || choice?.text || '' }];
    setHistory(newHistory);

    await new Promise(r => setTimeout(r, 800));
    setErrorMsg(null);

    try {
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

  if (!isMounted) return (
    <div className="h-screen bg-background flex items-center justify-center font-mono text-secondary text-xs uppercase tracking-widest">
      Loading Classified Data...
    </div>
  );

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

      {/* Top Controls — error + system menu */}
      <div className="absolute top-11 right-2 z-40 flex flex-col items-end gap-2 pointer-events-none">
        {errorMsg && (
          <div className="bg-alert/20 border border-alert text-alert font-mono text-[10px] p-2 shadow-lg pointer-events-auto max-w-[220px]">
            WARNING: {errorMsg}
          </div>
        )}
        <button 
          onClick={() => setIsSaveMenuOpen(true)}
          className="pointer-events-auto bg-surface border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-secondary hover:text-primary hover:border-accent transition-colors shadow-lg"
        >
          Menu
        </button>
      </div>

      {/* News Ticker */}
      <TickerBar items={state.ticker} />

      {/* ── DESKTOP layout: side-by-side ── */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        <OvalOffice state={state} narrativeHistory={history} scrollRef={scrollRef} />
        <div className="w-80 flex flex-col shrink-0 overflow-y-auto border-l border-border">
          <AdvisorsPanel advisors={state.advisors} />
          <PollTracker state={state} />
          <BriefingCard activeFiles={state.activeFiles} />
        </div>
      </div>

      {/* ── MOBILE layout: tabbed panels ── */}
      <div className="flex md:hidden flex-1 flex-col overflow-hidden">
        {/* Tab content */}
        <div className="flex-1 overflow-hidden">
          {mobileTab === 'narrative' ? (
            <OvalOffice state={state} narrativeHistory={history} scrollRef={scrollRef} />
          ) : (
            <div className="h-full overflow-y-auto bg-background">
              <AdvisorsPanel advisors={state.advisors} />
              <PollTracker state={state} />
              <BriefingCard activeFiles={state.activeFiles} />
            </div>
          )}
        </div>

        {/* Decision Panel — always visible above tab bar */}
        <DecisionPanel
          choices={state.choices}
          onSelect={handleChoice}
          disabled={isProcessing}
        />

        {/* Bottom Tab Bar */}
        <div className="flex shrink-0 bg-surface border-t border-border">
          <button
            onClick={() => setMobileTab('narrative')}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 font-mono text-[10px] uppercase tracking-widest transition-colors ${
              mobileTab === 'narrative' ? 'text-accent border-t-2 border-accent bg-accent/5' : 'text-secondary'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
            Briefing
          </button>
          <button
            onClick={() => setMobileTab('intel')}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 font-mono text-[10px] uppercase tracking-widest transition-colors relative ${
              mobileTab === 'intel' ? 'text-accent border-t-2 border-accent bg-accent/5' : 'text-secondary'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            Intel
            {state.crisisLevel !== 'routine' && (
              <span className="absolute top-1.5 right-6 w-2 h-2 rounded-full bg-alert animate-pulse" aria-label="Active alerts" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Decision Panel */}
      <div className="hidden md:block">
        <DecisionPanel
          choices={state.choices}
          onSelect={handleChoice}
          disabled={isProcessing}
        />
      </div>
    </div>
  );
}
