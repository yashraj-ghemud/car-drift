import { useState } from 'react';
import { CarState, GameStats, WeatherType } from './types';
import { GameCanvas } from './components/GameCanvas';
import { DashboardHUD } from './components/DashboardHUD';
import { ControlPanel } from './components/ControlPanel';
import { carAudio } from './audio';
import { Compass, HelpCircle, Sun, CloudRain, Eye, Check, Shield } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Initial States
  const [carState, setCarState] = useState<CarState>({
    isEngineOn: false,
    speedKmh: 0,
    rpm: 0,
    gear: 0,
    clutchPressed: false,
    handbrakeActive: false,
    steeringAngle: 0,
    damage: 0,
    isDrifting: false,
    isStalled: false,
  });

  const [stats, setStats] = useState<GameStats>({
    timer: 0,
    bestTime: null,
    checkpointIdx: 0,
    totalCheckpoints: 7, // 7 checkpoints in the circuit loop
    isFinished: false,
    isStarted: false,
    showTutorial: true,
    weather: 'SUNNY',
    cameraView: 'CHASE',
    clutchInputActive: false, // automated clutch by default
  });

  // Start Simulation & Resume Web Audio
  const handleStartGame = () => {
    carAudio.init(); // Boot audio context
    setIsPlaying(true);
  };

  const selectWeather = (w: WeatherType) => {
    setStats(prev => ({ ...prev, weather: w }));
  };

  const selectTransmission = (manualClutch: boolean) => {
    setStats(prev => ({ ...prev, clutchInputActive: manualClutch }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-zinc-950 flex flex-col">
      
      {!isPlaying ? (
        /* ==================== RACING WELCOME SCREEN ==================== */
        <div className="flex-1 flex items-center justify-center p-6 relative bg-gradient-to-br from-zinc-950 via-zinc-900 to-black select-none text-white font-sans">
          {/* Decorative glowing grid background lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

          <div className="max-w-2xl w-full bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative flex flex-col gap-6 animate-fade-in">
            {/* Header Identity */}
            <div className="text-center flex flex-col gap-1.5">
              <div className="mx-auto bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-black tracking-[0.2em] uppercase px-4 py-1 rounded-full w-fit">
                3D Physics Simulator
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-white mt-1 uppercase">
                Drift &amp; Drive <span className="text-amber-400">3D</span>
              </h1>
              <p className="text-zinc-400 text-xs md:text-sm font-medium mt-1">
                Winding mountain curves, manual transmissions, engine audio synthesis, and weather-dependent handling.
              </p>
            </div>

            {/* Mission brief section */}
            <div className="bg-zinc-950/50 rounded-2xl p-4 border border-white/5 flex flex-col gap-2">
              <div className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">Mission Objective</div>
              <p className="text-zinc-300 text-xs leading-normal">
                Guide your sports car through a <span className="text-amber-300 font-bold">1.2km winding asphalt circuit</span>. Avoid concrete barriers, traffic cones, and oil barrels. Complete all <span className="text-white font-bold">7 checkpoints</span> and drift across the chequered finish gate!
              </p>
            </div>

            {/* Setup Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Option A: Select Starting Weather handling effect */}
              <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
                <span className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">1. Environment Weather</span>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => selectWeather('SUNNY')}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'SUNNY'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Sun className="w-4 h-4 text-amber-400" />
                      <span>Dry Sunny (Max Grip)</span>
                    </div>
                    {stats.weather === 'SUNNY' && <Check className="w-4 h-4 text-amber-400" />}
                  </button>

                  <button
                    onClick={() => selectWeather('RAINY')}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'RAINY'
                        ? 'bg-blue-500/15 border-blue-500 text-blue-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CloudRain className="w-4 h-4 text-blue-400" />
                      <span>Wet Rainy (Slippery Drifts)</span>
                    </div>
                    {stats.weather === 'RAINY' && <Check className="w-4 h-4 text-blue-400" />}
                  </button>

                  <button
                    onClick={() => selectWeather('FOGGY')}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'FOGGY'
                        ? 'bg-zinc-500/15 border-zinc-500 text-zinc-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-zinc-400" />
                      <span>Foggy Night (Low Visibility)</span>
                    </div>
                    {stats.weather === 'FOGGY' && <Check className="w-4 h-4 text-zinc-400" />}
                  </button>
                </div>
              </div>

              {/* Option B: Choose Transmission Mode */}
              <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
                <span className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">2. Gearbox Transmission</span>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => selectTransmission(false)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      !stats.clutchInputActive
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex flex-col items-start">
                      <span>Semi-Automatic Gearbox</span>
                      <span className="text-[9px] font-medium text-zinc-500">Automated clutch system</span>
                    </div>
                    {!stats.clutchInputActive && <Check className="w-4 h-4 text-emerald-400" />}
                  </button>

                  <button
                    onClick={() => selectTransmission(true)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.clutchInputActive
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex flex-col items-start">
                      <span>Full Manual Gearbox</span>
                      <span className="text-[9px] font-medium text-zinc-500">Hold Shift key to operate clutch</span>
                    </div>
                    {stats.clutchInputActive && <Check className="w-4 h-4 text-amber-400" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Quick keys review panel */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 bg-zinc-950/30 py-2.5 px-4 rounded-xl border border-white/5 text-[11px] text-zinc-500 font-mono">
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">W, A, S, D</kbd> Drive</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">SPACE</kbd> Handbrake / Slide</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">Q / E</kbd> Gears Down/Up</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">I</kbd> Start Engine</div>
            </div>

            {/* Start CTA Button */}
            <button
              onClick={handleStartGame}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-black text-base py-3.5 rounded-2xl transition-all shadow-xl shadow-amber-950/20 active:scale-98 flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5 animate-spin" />
              <span>LAUNCH SIMULATION</span>
            </button>
          </div>
        </div>
      ) : (
        /* ==================== ACTIVE 3D GAMEPLAY VIEWPORT ==================== */
        <div className="flex-1 relative w-full h-full">
          
          {/* Three.js canvas layer */}
          <GameCanvas
            carState={carState}
            setCarState={setCarState}
            stats={stats}
            setStats={setStats}
          />

          {/* Telemetry HUD dashboard HUD overlay */}
          <DashboardHUD
            carState={carState}
            setCarState={setCarState}
            stats={stats}
            setStats={setStats}
          />

          {/* Keys/Tutorial side panel */}
          <ControlPanel stats={stats} setStats={setStats} />

          {/* Floating guide toggle button */}
          <button
            onClick={() => setStats(prev => ({ ...prev, showTutorial: !prev.showTutorial }))}
            className="absolute top-20 right-4 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all text-white/90 shadow-md backdrop-blur-md"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{stats.showTutorial ? 'Hide Manual' : 'Show Manual'}</span>
          </button>
          
          {/* Mobile Back to Menu button */}
          <button
            onClick={() => {
              carAudio.updateScreech(0);
              setIsPlaying(false);
            }}
            className="absolute top-4 left-4 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold transition-all text-white/90 shadow-md backdrop-blur-md"
          >
            ← Garage Menu
          </button>
        </div>
      )}
    </div>
  );
}
