import React from 'react';
import { GameStats } from '../types';
import { Compass, Key, Sparkles, AlertCircle, Info, Fuel, Thermometer, Lightbulb, Users, Car, TrafficCone, Moon } from 'lucide-react';

interface ControlPanelProps {
  stats: GameStats;
  setStats: React.Dispatch<React.SetStateAction<GameStats>>;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ stats, setStats }) => {
  if (!stats.showTutorial) return null;

  return (
    <div className="absolute top-20 left-4 max-w-xs bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-white pointer-events-auto z-10 shadow-2xl font-sans text-xs max-h-[80vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-sm tracking-wide text-amber-400 flex items-center gap-1.5 uppercase">
          <Compass className="w-4 h-4 animate-spin" />
          <span>Open-World Manual</span>
        </h3>
        <button
          onClick={() => setStats(prev => ({ ...prev, showTutorial: false }))}
          className="text-white/40 hover:text-white bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold"
        >
          Hide
        </button>
      </div>

      <div className="space-y-3.5">

        {/* Steering & Acceleration */}
        <div>
          <div className="font-semibold text-zinc-400 mb-1">STEERING &amp; ACCELERATION</div>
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
            <div className="flex justify-between">
              <span className="text-zinc-300">Handbrake (drift):</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">SPACE</kbd>
            </div>
          </div>
          <div className="mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal">
            <Info className="w-3 h-3 text-zinc-400 shrink-0 mt-0.5" />
            <span>Pedals are analog — they ramp up/down smoothly. ABS pulses brakes in low grip; TCS cuts power on wheelspin.</span>
          </div>
        </div>

        {/* Gearbox */}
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
          {stats.clutchInputActive ? (
            <div className="mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal">
              <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
              <span>
                <b>Manual:</b> Shifting without clutch → grinding. Dumping clutch at low RPM → stall.
                Starting in gear without clutch → car lurches &amp; dies.
              </span>
            </div>
          ) : (
            <div className="mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal">
              <Info className="w-3 h-3 text-zinc-400 shrink-0 mt-0.5" />
              <span>
                <b>Semi-auto:</b> Clutch is automated. Wrong gear at wrong speed will lug the engine and stall.
              </span>
            </div>
          )}
        </div>

        {/* NEW: Vehicle Systems */}
        <div className="bg-amber-950/30 border border-amber-500/20 p-2 rounded">
          <div className="font-semibold text-amber-400 mb-1 flex items-center gap-1">
            <Key className="w-3.5 h-3.5" />
            <span>VEHICLE SYSTEMS</span>
          </div>
          <div className="flex flex-col gap-1 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-zinc-300">Ignition:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">I</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Headlights:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">L</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">High-beam:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">K</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Horn:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">H</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Left signal:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">Z</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Right signal:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">X</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Hazard lights:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">J</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Seatbelt:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">B</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Door open/close:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">F</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Wipers:</span>
              <kbd className="bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700">V</kbd>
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

        {/* NEW: Open World features */}
        <div className="bg-zinc-950/40 p-2 rounded border border-white/5 space-y-1.5">
          <div className="font-semibold text-cyan-400 mb-1 flex items-center gap-1">
            <Car className="w-3.5 h-3.5" />
            <span>OPEN WORLD FEATURES</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Fuel className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
            <span><b className="text-emerald-400">Fuel:</b> Tank depletes with RPM/throttle. Refuel at any gas station (drive close &amp; stop).</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Thermometer className="w-3 h-3 text-orange-400 shrink-0 mt-0.5" />
            <span><b className="text-orange-400">Engine temp:</b> Heats up under load, cools at speed. Over 110°C → engine damages.</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Car className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
            <span><b className="text-cyan-400">NPC Traffic:</b> AI cars follow the road, keep gaps, stop at red lights.</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Users className="w-3 h-3 text-pink-400 shrink-0 mt-0.5" />
            <span><b className="text-pink-400">Pedestrians:</b> Walking people near buildings — please don't hit them!</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <TrafficCone className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
            <span><b className="text-amber-400">Traffic lights:</b> RED = stop, GREEN = go. Running reds counts violations.</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Lightbulb className="w-3 h-3 text-yellow-400 shrink-0 mt-0.5" />
            <span><b className="text-yellow-400">Headlights:</b> Required at night/fog. High-beam (K) extends reach.</span>
          </div>
          <div className="text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1">
            <Moon className="w-3 h-3 text-indigo-400 shrink-0 mt-0.5" />
            <span><b className="text-indigo-400">Day/Night:</b> Sun &amp; moon arc across the sky. Street lamps light up at dusk.</span>
          </div>
        </div>

        {/* Drift */}
        <div className="bg-zinc-950/40 p-2 rounded border border-white/5">
          <div className="font-semibold text-amber-400 mb-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW TO DRIFT</span>
          </div>
          <p className="text-zinc-400 leading-normal mb-2 text-[11px]">
            Accelerate to high speed, steer sharply into a corner, then hold <kbd className="bg-zinc-800 text-white px-1 py-0.2 rounded font-mono text-[9px]">SPACE</kbd> to lock the rear tires. Countersteer A/D to sustain!
          </p>
        </div>

        {/* Realistic Stall Scenarios */}
        <div className="bg-red-950/30 border border-red-500/20 p-2 rounded">
          <div className="font-semibold text-red-400 mb-1 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>WHEN ENGINE STALLS</span>
          </div>
          <ul className="text-[10px] text-zinc-400 leading-relaxed list-disc pl-3 space-y-0.5">
            <li>Releasing clutch too fast in gear at standstill with no throttle</li>
            <li>Driving in too-high gear at low speed (engine bogs below idle)</li>
            <li>Braking to a full stop in gear without clutch</li>
            <li>Starting engine in gear without clutch pressed (car lurches &amp; dies)</li>
            <li>Running out of fuel (tank empty)</li>
            <li>Engine overheating to critical temp (won't restart until cool)</li>
          </ul>
          <div className="mt-1.5 text-[10px] text-emerald-400 font-bold flex items-center gap-1">
            <Key className="w-3 h-3" />
            <span>Restart: CLUTCH (Shift) + I, OR shift to N + I</span>
          </div>
        </div>

        {/* Camera views */}
        <div className="text-[10px] text-zinc-400">
          <div className="font-semibold text-zinc-300 mb-1">CAMERA VIEWS (press C)</div>
          <div className="flex flex-wrap gap-1">
            <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]">CHASE</span>
            <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]">COCKPIT</span>
            <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]">BUMPER</span>
            <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]">DRONE</span>
          </div>
        </div>

      </div>
    </div>
  );
};
