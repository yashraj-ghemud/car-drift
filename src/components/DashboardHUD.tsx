import React from 'react';
import { CarState, GameStats, WeatherType } from '../types';
import { Shield, Timer, Wind, Compass, Camera, RefreshCw, Key, ShieldAlert } from 'lucide-react';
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
  // Format lap timing helper
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // Convert gear number to human literal
  const getGearLabel = (g: number) => {
    if (g === -1) return 'R';
    if (g === 0) return 'N';
    return g.toString();
  };

  // Web Audio mute controls
  const handleToggleMute = () => {
    carAudio.toggleMute();
    // Force simple re-render
    setStats(prev => ({ ...prev }));
  };

  // Switch weather options and update physics friction levels
  const handleWeatherChange = (w: WeatherType) => {
    setStats(prev => ({ ...prev, weather: w }));
  };

  // Start engine manual key trigger
  const handleIgnitionToggle = () => {
    if (carState.isEngineOn) {
      setCarState(prev => ({ ...prev, isEngineOn: false, rpm: 0 }));
    } else {
      carAudio.playStarter();
      setTimeout(() => {
        setCarState(prev => ({
          ...prev,
          isEngineOn: true,
          rpm: 1000,
          gear: 0,
          isStalled: false,
        }));
      }, 750);
    }
  };

  // Switch camera views
  const handleCameraChange = () => {
    setStats(prev => {
      let nextView: 'CHASE' | 'COCKPIT' | 'BUMPER' = 'CHASE';
      if (prev.cameraView === 'CHASE') nextView = 'COCKPIT';
      else if (prev.cameraView === 'COCKPIT') nextView = 'BUMPER';
      return { ...prev, cameraView: nextView };
    });
  };

  // Trigger level resets
  const handleReset = () => {
    // Dispatch custom key event 'r'
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
  };

  // Compute gauge rotation angles (RPM and Speed)
  const rpmPercent = Math.min(100, (carState.rpm / 8500) * 100);
  const speedPercent = Math.min(100, (carState.speedKmh / 260) * 100);

  // SVG needle coordinates derivation
  const getNeedleStyle = (percent: number, minAngle = -120, maxAngle = 120) => {
    const angle = minAngle + (percent / 100) * (maxAngle - minAngle);
    return {
      transform: `rotate(${angle}deg)`,
      transformOrigin: '50px 50px',
      transition: 'transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)',
    };
  };

  // Derive individual damage metrics
  const getSubDamage = (type: 'engine' | 'steering' | 'suspension' | 'chassis') => {
    const total = carState.damage;
    if (total === 0) return 0;
    switch (type) {
      case 'engine':
        return Math.min(100, Math.round(total * 1.15));
      case 'steering':
        return Math.min(100, total > 35 ? Math.round((total - 35) * 1.5) : 0);
      case 'suspension':
        return Math.min(100, Math.round(total * 0.85));
      case 'chassis':
        return total;
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none text-white font-sans z-10">
      
      {/* HEADER HUD: TIMERS & SETTINGS PANEL */}
      <div className="w-full flex justify-between items-start">
        {/* Progress trackers & metrics */}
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
        </div>

        {/* WEATHER & QUICK TOGGLE ACCESSIBILITY CONTROL BUTTONS */}
        <div className="flex flex-col gap-2 items-end pointer-events-auto">
          {/* Weather Settings */}
          <div className="bg-black/65 backdrop-blur-md p-1.5 rounded-xl border border-white/10 flex gap-1 shadow-lg">
            {(['SUNNY', 'RAINY', 'FOGGY'] as WeatherType[]).map((w) => (
              <button
                key={w}
                onClick={() => handleWeatherChange(w)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  stats.weather === w
                    ? 'bg-amber-500 text-black shadow'
                    : 'hover:bg-white/10 text-white/70'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          {/* Quick utility controls */}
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
                carAudio.getMuteState()
                  ? 'bg-red-500/20 border-red-500 text-red-400'
                  : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              }`}
            >
              {carAudio.getMuteState() ? 'AUDIO: MUTED' : 'AUDIO: ON'}
            </button>
          </div>
        </div>
      </div>

      {/* MID-SCREEN COMPLETION MESSAGE OVERLAYS */}
      {stats.isFinished && (
        <div className="self-center bg-emerald-950/90 border border-emerald-400/30 p-6 rounded-2xl pointer-events-auto shadow-2xl backdrop-blur-lg flex flex-col items-center gap-3 animate-fade-in text-center max-w-sm">
          <h2 className="text-3xl font-extrabold tracking-wide text-emerald-300">STAGE COMPLETED</h2>
          <p className="text-sm text-zinc-300 font-medium">Excellent driving performance!</p>
          <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-500/20 w-full flex flex-col gap-1 my-1 font-mono">
            <div className="flex justify-between">
              <span className="text-emerald-400">FINAL TIME:</span>
              <span className="font-bold">{formatTime(stats.timer)}</span>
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

      {/* BOTTOM CONTROL OVERLAYS: SPEEDOMETERS, COCKPIT MANUAL TRANSMISSIONS */}
      <div className="w-full flex justify-between items-end gap-4 mt-auto">
        
        {/* LOWER LEFT CONTROLS: IGNITION KEY, TRANSMISSION, SYSTEM DIAGNOSTICS */}
        <div className="flex flex-col gap-3 pointer-events-auto">
          {/* Diagnostic structural damage visual wireframe */}
          <div className="bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-4 items-center">
            {/* Outline schematic of a car body */}
            <div className="relative w-12 h-24 bg-zinc-900/40 border border-white/5 rounded-lg flex items-center justify-center p-1">
              <svg viewBox="0 0 40 80" className="w-full h-full text-zinc-600">
                {/* Wheels */}
                <rect x="2" y="10" width="6" height="14" rx="2" fill={getSubDamage('steering') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="32" y="10" width="6" height="14" rx="2" fill={getSubDamage('steering') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="2" y="54" width="6" height="14" rx="2" fill={getSubDamage('suspension') > 50 ? '#ef4444' : '#52525b'} />
                <rect x="32" y="54" width="6" height="14" rx="2" fill={getSubDamage('suspension') > 50 ? '#ef4444' : '#52525b'} />
                {/* Car Main Body */}
                <path d="M 10 12 L 30 12 L 34 26 L 34 60 L 30 72 L 10 72 L 6 60 L 6 26 Z" fill="none" stroke="#a1a1aa" strokeWidth="2" />
                {/* Engine block */}
                <rect x="12" y="16" width="16" height="10" fill={getSubDamage('engine') > 50 ? '#ef4444' : '#22c55e'} rx="1" />
                {/* Chassis spine */}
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

          {/* Ignition Key and manual setting switches */}
          <div className="bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-3 items-center">
            <button
              onClick={handleIgnitionToggle}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-bold text-xs transition-all ${
                carState.isEngineOn
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                  : 'bg-red-700 hover:bg-red-600 text-white animate-pulse'
              }`}
            >
              <Key className="w-4 h-4" />
              <span>{carState.isEngineOn ? 'ENGINE: ON' : 'START ENGINE'}</span>
            </button>

            {carState.isStalled && (
              <div className="text-xs bg-amber-500 text-black px-2.5 py-1.5 font-extrabold rounded-lg animate-bounce">
                ENGINE STALLED! Shift to N / Press Clutch & Key
              </div>
            )}

            {/* Manual transmission mode toggle */}
            <button
              onClick={() => setStats(prev => ({ ...prev, clutchInputActive: !prev.clutchInputActive }))}
              className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                stats.clutchInputActive
                  ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400'
              }`}
            >
              {stats.clutchInputActive ? '6-SPEED CLUTCH: MANUAL' : 'TRANSMISSION: SEMI-AUTO'}
            </button>
          </div>
        </div>

        {/* LOWER MIDDLE: THE GRAPHIC METALS GAUGES (RPM & SPEEDOMETERS) */}
        <div className="flex gap-4 pointer-events-auto bg-black/65 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10 shadow-xl self-end">
          {/* 1st Dial: Tachometer (RPM redline) */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Outer circle */}
              <circle cx="50" cy="50" r="45" stroke="#27272a" strokeWidth="6" fill="none" />
              {/* Arc indicator scale */}
              <path
                d="M 18.2 81.8 A 45 45 0 1 1 81.8 81.8"
                stroke="#52525b"
                strokeWidth="4"
                strokeDasharray="4 2"
                fill="none"
              />
              {/* Redline sector (7000 - 8500 RPM) */}
              <path
                d="M 68.2 21.8 A 45 45 0 0 1 81.8 81.8"
                stroke="#ef4444"
                strokeWidth="5"
                fill="none"
              />
              {/* Inner details */}
              <circle cx="50" cy="50" r="4" fill="#ef4444" />
              {/* Scale Numbers */}
              <text x="22" y="72" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">0</text>
              <text x="18" y="44" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">2</text>
              <text x="36" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">4</text>
              <text x="64" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">6</text>
              <text x="82" y="44" fill="#ef4444" fontSize="8" textAnchor="middle" fontWeight="bold">8</text>
              
              {/* Rotating gauge needle */}
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="10"
                stroke="#ef4444"
                strokeWidth="3.5"
                strokeLinecap="round"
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

          {/* Core Gear Engaged Indicator block */}
          <div className="flex flex-col items-center justify-center bg-zinc-900 border border-white/5 rounded-2xl w-14 h-24 px-2 my-auto shadow-inner">
            <span className="text-xs text-zinc-500 font-extrabold tracking-wider">GEAR</span>
            <span className={`text-4xl font-black font-mono ${
              carState.gear === -1 ? 'text-red-500' : carState.gear === 0 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {getGearLabel(carState.gear)}
            </span>
          </div>

          {/* 2nd Dial: Digital & Analog Speedometer */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="45" stroke="#27272a" strokeWidth="6" fill="none" />
              <path
                d="M 18.2 81.8 A 45 45 0 1 1 81.8 81.8"
                stroke="#a1a1aa"
                strokeWidth="4"
                strokeDasharray="4 2"
                fill="none"
              />
              <circle cx="50" cy="50" r="4" fill="#ffffff" />
              <text x="22" y="72" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">0</text>
              <text x="18" y="44" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">80</text>
              <text x="36" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">160</text>
              <text x="64" y="24" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontWeight="bold">240</text>
              
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="10"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={getNeedleStyle(speedPercent, -120, 120)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-9 text-center">
              <span className="text-2xl font-black font-mono tracking-tighter leading-none">
                {carState.speedKmh}
              </span>
              <span className="text-[9px] font-bold text-zinc-500 tracking-wider">KM/H</span>
            </div>
          </div>
        </div>

        {/* LOWER RIGHT: ACTIVE PEDAL FEEDBACK & SLIP INDICATORS */}
        <div className="flex flex-col gap-2 pointer-events-auto">
          {carState.isDrifting && (
            <div className="self-end bg-amber-500 text-black px-3 py-1 text-xs font-black rounded-lg tracking-wider animate-bounce flex items-center gap-1">
              <Wind className="w-4 h-4 animate-spin" />
              <span>DRIFTING</span>
            </div>
          )}

          {/* Graphic pedaling inputs indicators */}
          <div className="bg-black/65 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-lg flex gap-3">
            {stats.clutchInputActive && (
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] text-zinc-500 font-bold">CLUTCH</span>
                <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                  <div
                    className="w-full bg-amber-500/80 transition-all duration-75"
                    style={{ height: `${carState.clutchPressed ? 100 : 0}%` }}
                  />
                </div>
              </div>
            )}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-zinc-500 font-bold">BRAKE</span>
              <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                <div
                  className="w-full bg-red-600 transition-all duration-75"
                  style={{ height: `${(carState.handbrakeActive ? 100 : 0) || (carState.speedKmh > 0 ? 0 : 0)}%` }} // simulated brake level visualization
                />
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-zinc-500 font-bold">THROTTLE</span>
              <div className="w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end">
                <div
                  className="w-full bg-emerald-500 transition-all duration-75"
                  style={{ height: `${carState.isEngineOn && carState.rpm > 1000 ? Math.min(100, (carState.rpm / 8000) * 100) : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
