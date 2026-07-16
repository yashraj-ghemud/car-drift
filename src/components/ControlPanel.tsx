import React from 'react';
import { GameStats } from '../types';
import { Compass, Key, Sparkles, AlertCircle } from 'lucide-react';

interface ControlPanelProps {
  stats: GameStats;
  setStats: React.Dispatch<React.SetStateAction<GameStats>>;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ stats, setStats }) => {
  if (!stats.showTutorial) return null;

  return (
    <div className="absolute top-20 left-4 max-w-xs bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-white pointer-events-auto z-10 shadow-2xl font-sans text-xs">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-sm tracking-wide text-amber-400 flex items-center gap-1.5 uppercase">
          <Compass className="w-4 h-4 animate-spin" />
          <span>DRIVING MANUAL</span>
        </h3>
        <button
          onClick={() => setStats(prev => ({ ...prev, showTutorial: false }))}
          className="text-white/40 hover:text-white bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold"
        >
          Hide
        </button>
      </div>

      <div className="space-y-3.5">
        
        {/* Core Throttle Steering */}
        <div>
          <div className="font-semibold text-zinc-400 mb-1">STEERING & ACCELERATION</div>
          <div className="flex flex-col gap-1.5 font-mono">
            <div className="flex justify-between">
              <span className="text-zinc-300">Throttle (Gas):</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">W</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Steering Wheel:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">A / D</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Foot Brake:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">S</kbd>
            </div>
          </div>
        </div>

        {/* Handbrakes & Drifting mechanics */}
        <div className="bg-zinc-950/40 p-2 rounded border border-white/5">
          <div className="font-semibold text-amber-400 mb-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW TO DRIFT</span>
          </div>
          <p className="text-zinc-400 leading-normal mb-2 text-[11px]">
            Accelerate to high speed, steer sharply into a corner, then hold <kbd className="bg-zinc-800 text-white px-1 py-0.2 rounded font-mono text-[9px]">Spacebar</kbd> to lock the rear tires. Let the back slide, then countersteer A/D to sustain!
          </p>
          <div className="flex justify-between font-mono">
            <span className="text-zinc-300">E-Handbrake:</span>
            <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">SPACEBAR</kbd>
          </div>
        </div>

        {/* Transmission shifters */}
        <div>
          <div className="font-semibold text-zinc-400 mb-1">6-SPEED GEARBOX</div>
          <div className="flex flex-col gap-1.5 font-mono">
            <div className="flex justify-between">
              <span className="text-zinc-300">Gear Up:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">E</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Gear Down:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">Q</kbd>
            </div>
            {stats.clutchInputActive && (
              <div className="flex justify-between mt-1 text-amber-300">
                <span>Hold Clutch pedal:</span>
                <kbd className="bg-zinc-800 text-amber-300 px-1.5 py-0.5 rounded text-[10px] border border-amber-500/20">SHIFT</kbd>
              </div>
            )}
          </div>
          {stats.clutchInputActive && (
            <div className="mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal">
              <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
              <span>Shifting without clutch will stall the engine with a heavy physical jerk!</span>
            </div>
          )}
        </div>

        {/* Ignition commands */}
        <div>
          <div className="font-semibold text-zinc-400 mb-1">SYSTEMS COMMANDS</div>
          <div className="flex flex-col gap-1.5 font-mono">
            <div className="flex justify-between">
              <span className="text-zinc-300">Engine Ignition:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">I</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Camera View:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">C</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Reset Level:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">R</kbd>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
