import React from 'react';
import { CarState, GameStats, WeatherType } from '../types';
import { Shield, Timer, Wind, Compass, Camera, RefreshCw, Key, ShieldAlert, AlertTriangle, Fuel as FuelIcon, Thermometer, Lightbulb, DoorOpen, Volume2, VolumeX, Car, Users, TrafficCone } from 'lucide-react';
import { carAudio } from '../audio';

interface DashboardHUDProps {
  carState: CarState;
  setCarState: React.Dispatch<React.SetStateAction<CarState>>;
  stats: GameStats;
  setStats: React.Dispatch<React.SetStateAction<GameStats>>;
}

export const DashboardHUD: React.FC<DashboardHUDProps> = ({
  carState,
  setCarState,
  stats,
  setStats,
}) => {
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const getGearLabel = (g: number) => {
    if (g === -1) return 'R';
    if (g === 0) return 'N';
    return g.toString();
  };

  const handleToggleMute = () => {
    carAudio.toggleMute();
    setStats(prev => ({ ...prev }));
  };

  const handleWeatherChange = (w: WeatherType) => {
    setStats(prev => ({ ...prev, weather: w }));
  };

  const handleIgnitionToggle = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'i' }));
  };

  const handleCameraChange = () => {
    setStats(prev => {
      let nextView: 'CHASE' | 'COCKPIT' | 'BUMPER' | 'DRONE' = 'CHASE';
      if (prev.cameraView === 'CHASE') nextView = 'COCKPIT';
      else if (prev.cameraView === 'COCKPIT') nextView = 'BUMPER';
      else if (prev.cameraView === 'BUMPER') nextView = 'DRONE';
      return { ...prev, cameraView: nextView };
    });
  };

  const handleReset = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
  };

  // Quick-action key dispatch (sends synthetic keyboard events)
  const dispatchKey = (k: string) => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
    setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key: k })), 50);
  };

  const rpmPercent = Math.min(100, (carState.rpm / 8500) * 100);
  const speedPercent = Math.min(100, (carState.speedKmh / 260) * 100);

  const getNeedleStyle = (percent: number, minAngle = -120, maxAngle = 120) => {
    const angle = minAngle + (percent / 100) * (maxAngle - minAngle);
    return {
      transform: `rotate(${angle}deg)`,
      transformOrigin: '50px 50px',
      transition: 'transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)',
    };
  };

  const getSubDamage = (type: 'engine' | 'steering' | 'suspension' | 'chassis') => {
    const total = carState.damage;
    if (total === 0) return 0;
    switch (type) {
      case 'engine': return Math.min(100, Math.round(total * 1.15));
      case 'steering': return Math.min(100, total > 35 ? Math.round((total - 35) * 1.5) : 0);
      case 'suspension': return Math.min(100, Math.round(total * 0.85));
      case 'chassis': return total;
    }
  };

  const throttleHeight = Math.round(carState.throttleInput * 100);
  const brakeHeight = Math.round((carState.handbrakeActive ? 100 : carState.brakeInput * 100));
  const clutchHeight = Math.round(carState.clutchPosition * 100);
  const fuelHeight = Math.round(carState.fuel);
  const tempPercent = Math.min(100, Math.max(0, ((carState.engineTemp - 20) / 110) * 100));

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none text-white font-sans z-10">

      {/* HEADER HUD */}
      <div className="w-full flex justify-between items-start">
        {/* Timers & progress */}
        <div className="flex flex-col gap-2 pointer-events-auto bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-2 text-emerald-400">
            <Timer className="w-5 h-5 animate-pulse" />
            <span className="font-mono text-2xl font-bold tracking-wider">
              {formatTime(stats.timer)}
            </span>
          </div>
          {stats.bestTime !== null && (
            <div className="text-xs text-white/50 flex gap-1 font-mono">
              <span>BEST LAP:</span>
              <span className="text-emerald-400 font-bold">{formatTime(stats.bestTime)}</span>
            </div>
          )}
          <div className="text-sm font-semibold tracking-wide mt-1 flex justify-between items-center bg-white/5 px-2 py-1 rounded">
            <span className="text-zinc-400">CHECKPOINT</span>
            <span className="font-mono font-bold text-white bg-amber-500/80 px-1.5 rounded text-xs ml-2">
              {stats.checkpointIdx} / {stats.totalCheckpoints}
            </span>
          </div>
          {/* Odometer + Trip */}
          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
            <span>ODO: <span className="text-white">{carState.odometer.toFixed(2)} km</span></span>
            <span className="ml-3">TRIP: <span className="text-amber-300">{carState.tripMeter.toFixed(2)} km</span></span>
          </div>
        </div>

        {/* Weather + Quick toggles */}
        <div className="flex flex-col gap-2 items-end pointer-events-auto">
          <div className="bg-black/65 backdrop-blur-md p-1.5 rounded-xl border border-white/10 flex gap-1 shadow-lg">
            {(['SUNNY', 'RAINY', 'FOGGY', 'SNOWY', 'NIGHT'] as WeatherType[]).map((w) => (
              <button
                key={w}
                onClick={() => handleWeatherChange(w)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all ${
                  stats.weather === w ? 'bg-amber-500 text-black shadow' : 'hover:bg-white/10 text-white/70'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCameraChange}
              title="Change Camera Angle (C)"
              className="bg-black/65 hover:bg-zinc-800 border border-white/10 p-2.5 rounded-xl backdrop-blur-md shadow-lg transition-all flex items-center justify-center"
            >
              <Camera className="w-5 h-5 text-zinc-300" />
            </button>
            <button
              onClick={handleReset}
              title="Reset level position (R)"
              className="bg-black/65 hover:bg-zinc-800 border border-white/10 p-2.5 rounded-xl backdrop-blur-md shadow-lg transition-all flex items-center justify-center"
            >
              <RefreshCw className="w-5 h-5 text-amber-400" />
            </button>
            <button
              onClick={handleToggleMute}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                carAudio.getMuteState() ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              }`}
            >
              {carAudio.getMuteState() ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* NPC & Pedestrian toggles */}
          <div className="flex gap-1 bg-black/65 backdrop-blur-md p-1 rounded-lg border border-white/10 text-[10px]">
            <button
              onClick={() => setStats(prev => ({ ...prev, npcTrafficEnabled: !prev.npcTrafficEnabled }))}
              className={`px-2 py-1 rounded font-bold flex items-center gap-1 transition-all ${stats.npcTrafficEnabled ? 'bg-cyan-500/20 text-cyan-300' : 'text-zinc-500'}`}
            >
              <Car className="w-3 h-3" /> TRAFFIC
            </button>
            <button
              onClick={() => setStats(prev => ({ ...prev, pedestriansEnabled: !prev.pedestriansEnabled }))}
              className={`px-2 py-1 rounded font-bold flex items-center gap-1 transition-all ${stats.pedestriansEnabled ? 'bg-pink-500/20 text-pink-300' : 'text-zinc-500'}`}
            >
              <Users className="w-3 h-3" /> PEDS
            </button>
          </div>

          {/* Safety score panel */}
          <div className="bg-black/65 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 text-[10px] font-mono flex gap-3 shadow-lg">
            <span className="text-zinc-400">PED HIT:</span>
            <span className={stats.pedestriansHit > 0 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>{stats.pedestriansHit}</span>
            <span className="text-zinc-400 ml-2">CRASHES:</span>
            <span className={stats.npcCollisions > 0 ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>{stats.npcCollisions}</span>
            <span className="text-zinc-400 ml-2">RED LIGHTS:</span>
            <span className={stats.redLightsRun > 0 ? 'text-red-500 font-bold' : 'text-emerald-400 font-bold'}>{stats.redLightsRun}</span>
          </div>
        </div>
      </div>

      {/* WARNING BANNERS */}
      <div className="self-center flex flex-col gap-2 items-center">
        {carState.isCranking && (
          <div className="bg-blue-500/90 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg">
            CRANKING ENGINE…
          </div>
        )}
        {carState.isBogging && (
          <div className="bg-orange-500 text-black px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>ENGINE BOGGING — DOWNSHIFT OR RELEASE THROTTLE</span>
          </div>
        )}
        {carState.isGrinding && (
          <div className="bg-red-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>GEAR GRINDING — PRESS CLUTCH (SHIFT)</span>
          </div>
        )}
        {carState.isOverheating && (
          <div className="bg-red-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <Thermometer className="w-4 h-4" />
            <span>ENGINE OVERHEATING — STOP &amp; LET COOL</span>
          </div>
        )}
        {carState.isLowFuel && (
          <div className="bg-amber-500 text-black px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <FuelIcon className="w-4 h-4" />
            <span>LOW FUEL — FIND A GAS STATION</span>
          </div>
        )}
        {carState.isSpeeding && (
          <div className="bg-red-700/90 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <TrafficCone className="w-4 h-4" />
            <span>SPEEDING — LIMIT {carState.currentSpeedLimit} KM/H</span>
          </div>
        )}
        {carState.isDoorOpen && carState.speedKmh > 1 && (
          <div className="bg-amber-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <DoorOpen className="w-4 h-4" />
            <span>DOOR OPEN — PRESS F TO CLOSE</span>
          </div>
        )}
        {carState.isSeatbeltOff && carState.speedKmh > 1 && (
          <div className="bg-amber-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5">
            <Shield className="w-4 h-4" />
            <span>SEATBELT OFF — PRESS B TO BUCKLE</span>
          </div>
        )}
      </div>

      {/* Completion overlay */}
      {stats.isFinished && (
        <div className="self-center bg-emerald-950/90 border border-emerald-400/30 p-6 rounded-2xl pointer-events-auto shadow-2xl backdrop-blur-lg flex flex-col items-center gap-3 animate-fade-in text-center max-w-sm">
          <h2 className="text-3xl font-extrabold tracking-wide text-emerald-300">STAGE COMPLETED</h2>
          <p className="text-sm text-zinc-300 font-medium">Excellent driving performance!</p>
          <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-500/20 w-full flex flex-col gap-1 my-1 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-emerald-400">FINAL TIME:</span>
              <span className="font-bold">{formatTime(stats.timer)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-400">FUEL LEFT:</span>
              <span className="font-bold">{carState.fuel.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-400">DAMAGE:</span>
              <span className={`font-bold ${carState.damage > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>{carState.damage.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-400">SAFETY:</span>
              <span className={`font-bold ${stats.pedestriansHit + stats.npcCollisions + stats.redLightsRun > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                {stats.pedestriansHit + stats.npcCollisions + stats.redLightsRun === 0 ? 'PERFECT' : `${stats.pedestriansHit + stats.npcCollisions + stats.redLightsRun} INFRACTIONS`}
              </span>
            </div>
            {stats.bestTime && (
              <div className="flex justify-between text-xs mt-1 text-white/70">
                <span>BEST TIME:</span>
                <span>{formatTime(stats.bestTime)}</span>
              </div>
            )}
          </div>
          <button
            onClick={handleReset}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2.5 rounded-xl transition-all shadow-md active:scale-95"
          >
            Drive Again
          </button>
        </div>
      )}

      {/* BOTTOM CONTROLS */}
      <div className="w-full flex justify-between items-end gap-4 mt-auto">

        {/* LOWER LEFT: Diagnostics + Quick toggles */}
        <div className="flex flex-col items-start gap-3 pointer-events-auto">
          {/* Diagnostic visual + gauges */}
          <div className="bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-4 items-center">
            <div className="relative w-12 h-24 bg-zinc-900/40 border border-white/5 rounded-lg flex items-center justify-center p-1">
              <svg viewBox="0 0 40 80" className="w-full h-full text-zinc-600">
                <rect x="2" y="10" width="6" height="14" rx="2" fill={getSubDamage('steering') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="32" y="10" width="6" height="14" rx="2" fill={getSubDamage('steering') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="2" y="54" width="6" height="14" rx="2" fill={getSubDamage('suspension') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="32" y="54" width="6" height="14" rx="2" fill={getSubDamage('suspension') > 50 ? '#ef4444' : '#52525b'} />
                <path d="M 10 12 L 30 12 L 34 26 L 34 60 L 30 72 L 10 72 L 6 60 L 6 26 Z" fill="none" stroke="#a1a1aa" strokeWidth="2" />
                <rect x="12" y="16" width="16" height="10" fill={getSubDamage('engine') > 50 ? '#ef4444' : '#22c55e'} rx="1" />
                <line x1="20" y1="26" x2="20" y2="72" stroke="#71717a" strokeWidth="2" />
              </svg>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] tracking-widest font-black text-zinc-400">VEHICLE HEALTH</div>
              <div className="flex justify-between text-xs gap-6">
                <span className="text-zinc-300">Engine Core:</span>
                <span className={`font-mono font-bold ${getSubDamage('engine') > 60 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {100 - getSubDamage('engine')}%
                </span>
              </div>
              <div className="flex justify-between text-xs gap-6">
                <span className="text-zinc-300">Steering rack:</span>
                <span className={`font-mono font-bold ${getSubDamage('steering') > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {100 - getSubDamage('steering')}%
                </span>
              </div>
              <div className="flex justify-between text-xs gap-6">
                <span className="text-zinc-300">Suspension dampers:</span>
                <span className={`font-mono font-bold ${getSubDamage('suspension') > 50 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {100 - getSubDamage('suspension')}%
                </span>
              </div>
              {carState.damage > 0 && (
                <div className="mt-1.5 flex items-center gap-1.5 bg-red-950/60 text-red-300 text-[10px] font-bold px-2 py-0.5 rounded border border-red-500/20 animate-pulse">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>PERFORMANCE DEGRADED</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick-action buttons — Lights, Horn, Signals, Seatbelt, Door, Wipers */}
          <div className="bg-black/65 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 shadow-lg flex gap-1.5 flex-wrap max-w-md">
            <button
              onClick={() => dispatchKey('l')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.headlightsOn ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Headlights (L)"
            >
              <Lightbulb className="w-3.5 h-3.5" /> LIGHTS
            </button>
            <button
              onClick={() => dispatchKey('k')}
              disabled={!carState.headlightsOn}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.highBeamOn ? 'bg-yellow-400/30 border-yellow-400 text-yellow-200' : 'bg-zinc-800 border-zinc-700 text-zinc-400'} ${!carState.headlightsOn ? 'opacity-30' : ''}`}
              title="High-beam (K)"
            >
              <Lightbulb className="w-3.5 h-3.5" /> HIGH
            </button>
            <button
              onMouseDown={() => dispatchKey('h')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.hornActive ? 'bg-amber-500/30 border-amber-500 text-amber-300 animate-pulse' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Horn (H)"
            >
              📣 HORN
            </button>
            <button
              onClick={() => dispatchKey('z')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${(carState.turnSignal === 'LEFT' || carState.turnSignal === 'HAZARD') ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 animate-pulse' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Left Signal (Z)"
            >
              ← LEFT
            </button>
            <button
              onClick={() => dispatchKey('x')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${(carState.turnSignal === 'RIGHT' || carState.turnSignal === 'HAZARD') ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 animate-pulse' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Right Signal (X)"
            >
              RIGHT →
            </button>
            <button
              onClick={() => dispatchKey('j')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.turnSignal === 'HAZARD' ? 'bg-orange-500/20 border-orange-500 text-orange-300 animate-pulse' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Hazard (J)"
            >
              ⚠ HAZARD
            </button>
            <button
              onClick={() => dispatchKey('b')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.seatbeltOn ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-red-900/40 border-red-700 text-red-300 animate-pulse'}`}
              title="Seatbelt (B)"
            >
              <Shield className="w-3.5 h-3.5" /> BELT
            </button>
            <button
              onClick={() => dispatchKey('f')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.doorClosed ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-red-900/40 border-red-700 text-red-300 animate-pulse'}`}
              title="Door (F)"
            >
              <DoorOpen className="w-3.5 h-3.5" /> DOOR
            </button>
            <button
              onClick={() => dispatchKey('v')}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${carState.wipersOn ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
              title="Wipers (V)"
            >
              🪡 WIPER
            </button>
          </div>

          {/* Ignition + Stall + Transmission toggle */}
          <div className="bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-3 items-center flex-wrap">
            <button
              onClick={handleIgnitionToggle}
              disabled={carState.isCranking}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-bold text-xs transition-all ${
                carState.isCranking ? 'bg-blue-500/40 text-white/70 cursor-wait'
                : carState.isEngineOn ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                : 'bg-red-700 hover:bg-red-600 text-white animate-pulse'
              }`}
            >
              <Key className="w-4 h-4" />
              <span>{carState.isCranking ? 'CRANKING…' : carState.isEngineOn ? 'ENGINE: ON' : 'START ENGINE'}</span>
            </button>

            {carState.isStalled && (
              <div className="text-xs bg-amber-500 text-black px-2.5 py-1.5 font-extrabold rounded-lg animate-bounce">
                ⚠ STALLED: Q to neutral, then I
              </div>
            )}

            <button
              onClick={() => setStats(prev => ({ ...prev, clutchInputActive: !prev.clutchInputActive }))}
              className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                stats.clutchInputActive ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
              }`}
            >
              {stats.clutchInputActive ? '6-SPEED CLUTCH: MANUAL' : 'TRANSMISSION: SEMI-AUTO'}
            </button>
          </div>
        </div>

        {/* LOWER MIDDLE: GAUGES — RPM, GEAR, SPEED, FUEL, TEMP */}
        <div className="flex gap-4 pointer-events-auto bg-black/65 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10 shadow-xl self-end">
          {/* Tachometer */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="45" stroke="#27272a" strokeWidth="6" fill="none" />
              <path d="M 18.2 81.8 A 45 45 0 1 1 81.8 81.8" stroke="#52525b" strokeWidth="4" strokeDasharray="4 2" fill="none" />
              <path d="M 68.2 21.8 A 45 45 0 0 1 81.8 81.8" stroke="#ef4444" strokeWidth="5" fill="none" />
              <circle cx="50" cy="50" r="4" fill={carState.isBogging ? '#f97316' : '#ef4444'} />
              <text x="22" y="72" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">0</text>
              <text x="18" y="44" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">2</text>
              <text x="36" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">4</text>
              <text x="64" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">6</text>
              <text x="82" y="44" fill="#ef4444" fontSize="8" textAnchor="middle" fontWeight="bold">8</text>
              <line
                x1="50" y1="50" x2="50" y2="10"
                stroke={carState.isBogging ? '#f97316' : '#ef4444'}
                strokeWidth="3.5" strokeLinecap="round"
                style={getNeedleStyle(rpmPercent)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-9 text-center">
              <span className="text-xl font-black font-mono tracking-tighter leading-none">
                {Math.round(carState.rpm / 100) * 100}
              </span>
              <span className="text-[9px] font-bold text-zinc-500 tracking-wider">RPM x100</span>
            </div>
          </div>

          {/* Gear indicator */}
          <div className={`flex flex-col items-center justify-center bg-zinc-900 border ${carState.isGrinding ? 'border-red-500 animate-pulse' : 'border-white/5'} rounded-2xl w-14 h-24 px-2 my-auto shadow-inner`}>
            <span className="text-xs text-zinc-500 font-extrabold tracking-wider">GEAR</span>
            <span className={`text-4xl font-black font-mono ${
              carState.gear === -1 ? 'text-red-500' : carState.gear === 0 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {getGearLabel(carState.gear)}
            </span>
          </div>

          {/* Speedometer */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="45" stroke="#27272a" strokeWidth="6" fill="none" />
              <path d="M 18.2 81.8 A 45 45 0 1 1 81.8 81.8" stroke="#a1a1aa" strokeWidth="4" strokeDasharray="4 2" fill="none" />
              <circle cx="50" cy="50" r="4" fill="#ffffff" />
              <text x="22" y="72" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">0</text>
              <text x="18" y="44" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">80</text>
              <text x="36" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">160</text>
              <text x="64" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">240</text>
              <line
                x1="50" y1="50" x2="50" y2="10"
                stroke={carState.isSpeeding ? '#ef4444' : '#ffffff'}
                strokeWidth="3.5" strokeLinecap="round"
                style={getNeedleStyle(speedPercent, -120, 120)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-9 text-center">
              <span className={`text-2xl font-black font-mono tracking-tighter leading-none ${carState.isSpeeding ? 'text-red-400' : ''}`}>
                {carState.speedKmh}
              </span>
              <span className="text-[9px] font-bold text-zinc-500 tracking-wider">KM/H</span>
              <span className="text-[8px] text-amber-400 font-bold mt-0.5">LIMIT {carState.currentSpeedLimit}</span>
            </div>
          </div>

          {/* Fuel gauge (vertical bar) */}
          <div className="flex flex-col items-center justify-center w-14 h-28 px-1 my-auto">
            <div className="text-[10px] text-emerald-400 font-bold mb-1 flex items-center gap-0.5">
              <FuelIcon className="w-3 h-3" /> FUEL
            </div>
            <div className="relative w-7 h-20 bg-zinc-900 border border-white/5 rounded-md overflow-hidden flex items-end">
              <div
                className={`w-full transition-all duration-300 ${carState.fuel < 15 ? 'bg-red-500 animate-pulse' : carState.fuel < 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                style={{ height: `${fuelHeight}%` }}
              />
            </div>
            <span className="text-[9px] text-zinc-300 font-mono mt-0.5">{carState.fuel.toFixed(0)}%</span>
          </div>

          {/* Temp gauge (vertical bar) */}
          <div className="flex flex-col items-center justify-center w-14 h-28 px-1 my-auto">
            <div className={`text-[10px] font-bold mb-1 flex items-center gap-0.5 ${carState.isOverheating ? 'text-red-400 animate-pulse' : 'text-orange-400'}`}>
              <Thermometer className="w-3 h-3" /> TEMP
            </div>
            <div className="relative w-7 h-20 bg-zinc-900 border border-white/5 rounded-md overflow-hidden flex items-end">
              <div
                className={`w-full transition-all duration-300 ${carState.engineTemp > 110 ? 'bg-red-500 animate-pulse' : carState.engineTemp > 90 ? 'bg-amber-500' : 'bg-cyan-500'}`}
                style={{ height: `${tempPercent}%` }}
              />
            </div>
            <span className="text-[9px] text-zinc-300 font-mono mt-0.5">{carState.engineTemp.toFixed(0)}°C</span>
          </div>
        </div>

        {/* LOWER RIGHT: Pedals + Drift + ABS/TCS indicators */}
        <div className="flex flex-col gap-2 pointer-events-auto items-end">
          {/* ABS / TCS / Speed Limit indicators */}
          <div className="flex gap-1.5">
            {carState.absActive && (
              <div className="bg-amber-500 text-black px-2 py-1 text-[10px] font-black rounded-lg tracking-wider animate-pulse flex items-center gap-1">
                <Shield className="w-3 h-3" /> ABS
              </div>
            )}
            {carState.tcsActive && (
              <div className="bg-cyan-500 text-black px-2 py-1 text-[10px] font-black rounded-lg tracking-wider animate-pulse flex items-center gap-1">
                <Shield className="w-3 h-3" /> TCS
              </div>
            )}
            {carState.isDrifting && (
              <div className="bg-amber-500 text-black px-3 py-1 text-xs font-black rounded-lg tracking-wider animate-bounce flex items-center gap-1">
                <Wind className="w-4 h-4 animate-spin" />
                <span>DRIFTING</span>
              </div>
            )}
          </div>

          {/* Pedal bars */}
          <div className="bg-black/65 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-lg flex gap-3">
            {stats.clutchInputActive && (
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] text-amber-400 font-bold">CLUTCH</span>
                <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                  <div className="w-full bg-amber-500/80 transition-all duration-75" style={{ height: `${clutchHeight}%` }} />
                </div>
                <span className="text-[8px] text-zinc-500 font-mono">{clutchHeight}%</span>
              </div>
            )}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-red-400 font-bold">BRAKE</span>
              <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                <div className="w-full bg-red-600 transition-all duration-75" style={{ height: `${brakeHeight}%` }} />
              </div>
              <span className="text-[8px] text-zinc-500 font-mono">{brakeHeight}%</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-emerald-400 font-bold">THROTTLE</span>
              <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                <div className="w-full bg-emerald-500 transition-all duration-75" style={{ height: `${throttleHeight}%` }} />
              </div>
              <span className="text-[8px] text-zinc-500 font-mono">{throttleHeight}%</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
