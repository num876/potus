'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameState } from '@/types/game';

interface SaveSlot {
  id: string;
  name: string;
  timestamp: number;
  turn: number;
  state: GameState;
  history: { role: string; content: string }[];
}

interface SaveLoadMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentState: GameState;
  currentHistory: { role: string; content: string }[];
  onLoad: (state: GameState, history: { role: string; content: string }[]) => void;
}

export default function SaveLoadMenu({ isOpen, onClose, currentState, currentHistory, onLoad }: SaveLoadMenuProps) {
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('save');
  const [saves, setSaves] = useState<SaveSlot[]>([]);
  const [newSaveName, setNewSaveName] = useState('');

  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem('potus_manual_saves');
      if (stored) {
        try {
          setSaves(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse saves');
        }
      }
      setNewSaveName(`Turn ${currentState.turn} - ${new Date().toLocaleDateString()}`);
    }
  }, [isOpen, currentState.turn]);

  const handleSave = (idToOverwrite?: string) => {
    const newSave: SaveSlot = {
      id: idToOverwrite || Date.now().toString(),
      name: newSaveName.trim() || `Turn ${currentState.turn} Save`,
      timestamp: Date.now(),
      turn: currentState.turn,
      state: currentState,
      history: currentHistory,
    };

    let updatedSaves = [...saves];
    if (idToOverwrite) {
      updatedSaves = updatedSaves.map(s => s.id === idToOverwrite ? newSave : s);
    } else {
      updatedSaves.push(newSave);
    }

    // Sort by newest first
    updatedSaves.sort((a, b) => b.timestamp - a.timestamp);
    
    setSaves(updatedSaves);
    localStorage.setItem('potus_manual_saves', JSON.stringify(updatedSaves));
    setNewSaveName('');
    onClose();
  };

  const handleDelete = (id: string) => {
    const updatedSaves = saves.filter(s => s.id !== id);
    setSaves(updatedSaves);
    localStorage.setItem('potus_manual_saves', JSON.stringify(updatedSaves));
  };

  const handleLoad = (save: SaveSlot) => {
    onLoad(save.state, save.history);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-surface border border-border w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b border-border bg-black/20">
            <h2 className="font-mono text-sm uppercase tracking-widest text-primary">System Interface</h2>
            <button onClick={onClose} className="text-secondary hover:text-alert font-mono text-xs uppercase px-2 py-1">
              [CLOSE]
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            <button 
              className={`flex-1 py-3 font-mono text-xs uppercase tracking-widest transition-colors ${activeTab === 'save' ? 'bg-accent/10 text-accent border-b-2 border-accent' : 'text-secondary hover:text-primary'}`}
              onClick={() => setActiveTab('save')}
            >
              Save Game
            </button>
            <button 
              className={`flex-1 py-3 font-mono text-xs uppercase tracking-widest transition-colors ${activeTab === 'load' ? 'bg-accent/10 text-accent border-b-2 border-accent' : 'text-secondary hover:text-primary'}`}
              onClick={() => setActiveTab('load')}
            >
              Load Game
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto flex-1 bg-background/30">
            
            {activeTab === 'save' && (
              <div className="space-y-6">
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={newSaveName}
                    onChange={(e) => setNewSaveName(e.target.value)}
                    placeholder="Enter save name..."
                    className="flex-1 bg-background border border-border px-4 py-2 font-mono text-sm text-primary focus:outline-none focus:border-accent transition-colors"
                  />
                  <button 
                    onClick={() => handleSave()}
                    className="bg-accent text-background px-6 py-2 font-bold uppercase text-xs tracking-widest hover:bg-accent/90 transition-colors"
                  >
                    Create Save
                  </button>
                </div>
                
                <div className="space-y-3">
                  {saves.length === 0 ? (
                    <div className="text-center py-8 text-secondary font-mono text-xs uppercase">No existing saves</div>
                  ) : (
                    saves.map(save => (
                      <div key={save.id} className="flex justify-between items-center gap-3 border border-border p-3 bg-surface hover:bg-surface/80 transition-colors">
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-primary text-sm truncate">{save.name}</div>
                          <div className="font-mono text-xs text-secondary mt-0.5">
                            Turn {save.turn} • {new Date(save.timestamp).toLocaleString()}
                          </div>
                        </div>
                        <button 
                          onClick={() => handleSave(save.id)}
                          className="shrink-0 text-accent hover:text-accent/80 font-mono text-xs uppercase px-3 py-2 border border-accent/30 hover:border-accent active:border-accent transition-colors"
                        >
                          Overwrite
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'load' && (
              <div className="space-y-3">
                {saves.length === 0 ? (
                  <div className="text-center py-8 text-secondary font-mono text-xs uppercase">No saves found</div>
                ) : (
                  saves.map(save => (
                    <div key={save.id} className="flex flex-col gap-2 border border-border p-3 bg-surface hover:bg-surface/80 transition-colors">
                      <div>
                        <div className="font-display text-primary text-sm">{save.name}</div>
                        <div className="font-mono text-xs text-secondary mt-0.5">
                          Turn {save.turn} • {new Date(save.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleLoad(save)}
                          className="flex-1 bg-accent text-background px-4 py-2 font-bold uppercase text-xs tracking-widest hover:bg-accent/90 active:bg-accent/80 transition-colors"
                        >
                          Load
                        </button>
                        <button 
                          onClick={() => handleDelete(save.id)}
                          className="text-alert border border-alert/30 hover:bg-alert/10 active:bg-alert/10 px-3 py-2 font-bold uppercase text-xs tracking-widest transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
