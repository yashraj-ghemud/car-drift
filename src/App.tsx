import { useState } from 'react';
import { CarState, GameStats, WeatherType, TimeOfDay } from './types';
import { GameCanvas } from './components/GameCanvas';
import { DashboardHUD } from './components/DashboardHUD';
import { ControlPanel } from './components/ControlPanel';
import { carAudio } from './audio';
import { Compass, HelpCircle, Sun, CloudRain, Eye, Snowflake, Moon, Check, Shield, Car, Users, Fuel, TrafficCone } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Initial States — full realistic open-world vehicle systems
  const [carState, setCarState] = useState<CarState>({
    isEngineOn: false,
    speedKmh: 0,
    rpm: 0,
    gear: 0,
    clutchPressed: false,
    clutchPosition: 0,
    throttleInput: 0,
    brakeInput: 0,
    handbrakeActive: false,
    steeringAngle: 0,
    damage: 0,
    isDrifting: false,
    isStalled: false,
    isBogging: false,
    isGrinding: false,
    isCranking: false,
    // NEW systems
    fuel: 78,
    engineTemp: 22,
    headlightsOn: false,
    highBeamOn: false,
    turnSignal: 'OFF',
    seatbeltOn: false,
    doorClosed: false,
    hornActive: false,
    wipersOn: false,
    absActive: false,
    tcsActive: false,
    reverseLightsOn: false,
    odometer: 0,
    tripMeter: 0,
    isOverheating: false,
    isLowFuel: false,
    isDoorOpen: true,
    isSeatbeltOff: true,
    isSpeeding: false,
    currentSpeedLimit: 50,
    handbrakeEngaged: true,
  });

  const [stats, setStats] = useState<GameStats>({
    timer: 0,
    bestTime: null,
    checkpointIdx: 0,
    totalCheckpoints: 7, // 7 checkpoints in the circuit loop
    isFinished: false,
    isStarted: false,
    showTutorial: false,
    weather: 'SUNNY',
    cameraView: 'CHASE',
    clutchInputActive: false, // automated clutch by default
    timeOfDay: 'DAY',
    npcTrafficEnabled: true,
    pedestriansEnabled: true,
    pedestriansHit: 0,
    npcCollisions: 0,
    redLightsRun: 0,
    playerName: 'Driver',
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

  const selectTimeOfDay = (t: TimeOfDay) => {
    setStats(prev => ({ ...prev, timeOfDay: t }));
  };

  const toggleNPCTraffic = () => {
    setStats(prev => ({ ...prev, npcTrafficEnabled: !prev.npcTrafficEnabled }));
  };

  const togglePedestrians = () => {
    setStats(prev => ({ ...prev, pedestriansEnabled: !prev.pedestriansEnabled }));
  };

  const nextStep =
    !carState.doorClosed ? 'Press F to close the door'
    : !carState.isEngineOn ? (carState.isCranking ? 'Starting…' : carState.gear !== 0 && !carState.isStalled ? 'Press Q for neutral, then I to start' : 'Press I to start the engine')
    : carState.gear === 0 ? 'Press E for first gear'
    : carState.speedKmh < 3 && carState.odometer < 0.02 ? 'Hold W to drive, A and D to steer'
    : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-zinc-950 flex flex-col">

      {!isPlaying ? (
        /* ==================== RACING WELCOME SCREEN ==================== */
        <div className="flex-1 flex items-center justify-center p-6 relative bg-gradient-to-br from-zinc-950 via-zinc-900 to-black select-none text-white font-sans">
          {/* Decorative glowing grid background lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

          <div className="max-w-3xl w-full bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative flex flex-col gap-6 animate-fade-in max-h-[95vh] overflow-y-auto">
            {/* Header Identity */}
            <div className="text-center flex flex-col gap-1.5">
              <div className="mx-auto bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-black tracking-[0.2em] uppercase px-4 py-1 rounded-full w-fit">
                Open-World Realistic Sim v2
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-white mt-1 uppercase">
                Drift &amp; Drive <span className="text-amber-400">3D</span>
              </h1>
              <p className="text-zinc-400 text-xs md:text-sm font-medium mt-1">
                Full manual transmission, NPC traffic, pedestrians, traffic lights, fuel &amp; engine-temperature systems,
                day/night cycle, and weather-dependent handling.
              </p>
            </div>

            {/* Mission brief section */}
            <div className="bg-zinc-950/50 rounded-2xl p-4 border border-white/5 flex flex-col gap-2">
              <div className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">Mission Objective</div>
              <p className="text-zinc-300 text-xs leading-normal">
                Drive through a <span className="text-amber-300 font-bold">living open world</span> with NPC cars &amp; pedestrians.
                Obey <span className="text-white font-bold">speed limits</span> &amp; <span className="text-red-400 font-bold">traffic lights</span>.
                Watch your <span className="text-emerald-400 font-bold">fuel</span> &amp; <span className="text-orange-400 font-bold">engine temperature</span>.
                Complete all <span className="text-white font-bold">7 checkpoints</span> without stalling, overheating, or running out of fuel.
              </p>
            </div>

            {/* Setup Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Option A: Weather */}
              <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
                <span className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">1. Environment Weather</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => selectWeather('SUNNY')}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'SUNNY'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span>Dry Sunny</span>
                  </button>

                  <button
                    onClick={() => selectWeather('RAINY')}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'RAINY'
                        ? 'bg-blue-500/15 border-blue-500 text-blue-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <CloudRain className="w-4 h-4 text-blue-400" />
                    <span>Rainy</span>
                  </button>

                  <button
                    onClick={() => selectWeather('FOGGY')}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'FOGGY'
                        ? 'bg-zinc-500/15 border-zinc-500 text-zinc-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <Eye className="w-4 h-4 text-zinc-400" />
                    <span>Foggy</span>
                  </button>

                  <button
                    onClick={() => selectWeather('SNOWY')}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      stats.weather === 'SNOWY'
                        ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <Snowflake className="w-4 h-4 text-cyan-400" />
                    <span>Snowy</span>
                  </button>

                  <button
                    onClick={() => selectWeather('NIGHT')}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all col-span-2 ${
                      stats.weather === 'NIGHT'
                        ? 'bg-indigo-500/15 border-indigo-500 text-indigo-300'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    <Moon className="w-4 h-4 text-indigo-400" />
                    <span>Night Drive (Headlights required)</span>
                  </button>
                </div>
              </div>

              {/* Option B: Transmission */}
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
                      <span>Semi-Automatic</span>
                      <span className="text-[9px] font-medium text-zinc-500">Automated clutch</span>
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
                      <span className="text-[9px] font-medium text-zinc-500">Hold Shift = clutch pedal</span>
                    </div>
                    {stats.clutchInputActive && <Check className="w-4 h-4 text-amber-400" />}
                  </button>
                </div>
              </div>

              {/* Option C: NPC Traffic & Pedestrians */}
              <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
                <span className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">3. Living World</span>
                <button
                  onClick={toggleNPCTraffic}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    stats.npcTrafficEnabled
                      ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300'
                      : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4" />
                    <span>NPC Traffic</span>
                  </div>
                  <span className="text-[9px] font-mono">{stats.npcTrafficEnabled ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={togglePedestrians}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    stats.pedestriansEnabled
                      ? 'bg-pink-500/15 border-pink-500 text-pink-300'
                      : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Pedestrians</span>
                  </div>
                  <span className="text-[9px] font-mono">{stats.pedestriansEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              {/* Option D: Time of Day */}
              <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
                <span className="text-[10px] tracking-wider font-black text-zinc-500 uppercase">4. Time of Day</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['DAWN', 'DAY', 'DUSK', 'NIGHT'] as TimeOfDay[]).map(t => (
                    <button
                      key={t}
                      onClick={() => selectTimeOfDay(t)}
                      className={`p-2 rounded-lg border text-[10px] font-bold transition-all ${
                        stats.timeOfDay === t
                          ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="bg-zinc-950/30 rounded-xl p-3 border border-white/5 grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Fuel className="w-3.5 h-3.5 text-emerald-400" />
                <span>Fuel &amp; Refuel</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <TrafficCone className="w-3.5 h-3.5 text-amber-400" />
                <span>Traffic Lights</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Car className="w-3.5 h-3.5 text-cyan-400" />
                <span>NPC AI Cars</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Users className="w-3.5 h-3.5 text-pink-400" />
                <span>Pedestrians</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Shield className="w-3.5 h-3.5 text-red-400" />
                <span>Damage System</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Sun className="w-3.5 h-3.5 text-orange-400" />
                <span>Engine Temp</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
                <span>Day/Night</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Open World</span>
              </div>
            </div>

            {/* Quick keys review panel */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 bg-zinc-950/30 py-2.5 px-4 rounded-xl border border-white/5 text-[11px] text-zinc-500 font-mono">
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">W A S D</kbd> Drive</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">Q/E</kbd> Gears</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">Shift</kbd> Clutch</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">I</kbd> Ignition</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">L</kbd> Lights</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">H</kbd> Horn</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">Z/X</kbd> Signals</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">B</kbd> Seatbelt</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">F</kbd> Door</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">V</kbd> Wipers</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">C</kbd> Camera</div>
              <div><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700">R</kbd> Reset</div>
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
            className="absolute top-4 left-1/2 ml-1 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all text-white/90 shadow-md backdrop-blur-md"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{stats.showTutorial ? 'Hide keys' : 'Show keys'}</span>
          </button>

          {/* What to do next, until the car is moving */}
          {nextStep && (
            <div role="status" className="absolute top-16 left-1/2 -translate-x-1/2 bg-amber-400 text-black px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
              {nextStep}
            </div>
          )}

          {/* Mobile Back to Menu button */}
          <button
            onClick={() => {
              carAudio.updateScreech(0);
              carAudio.updateHorn(false);
              setIsPlaying(false);
            }}
            className="absolute top-4 right-1/2 mr-1 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold transition-all text-white/90 shadow-md backdrop-blur-md"
          >
            ← Garage Menu
          </button>
        </div>
      )}
    </div>
  );
}
