/**
 * Real-time sound synthesis for the car simulator using Web Audio API.
 * Synthesizes engine cylinder firing, tire screeches, starter motor,
 * crash impacts, gear grinding, distinct stall sputter, and engine bog.
 */

class CarAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  // Engine sound nodes
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private cylinderMod: OscillatorNode | null = null;
  private cylinderModGain: GainNode | null = null;

  // Tire screech nodes
  private screechNoise: AudioBufferSourceNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private screechGain: GainNode | null = null;

  // Gear grind continuous node (when shifting without clutch in manual mode)
  private grindNoise: AudioBufferSourceNode | null = null;
  private grindFilter: BiquadFilterNode | null = null;
  private grindGain: GainNode | null = null;

  // Horn nodes (continuous)
  private hornOsc1: OscillatorNode | null = null;
  private hornOsc2: OscillatorNode | null = null;
  private hornGain: GainNode | null = null;

  // Turn-signal ticker (metronome)
  private signalTimer: number = 0;
  private signalActive: 'OFF' | 'LEFT' | 'RIGHT' | 'HAZARD' = 'OFF';

  // Volume master
  private masterGain: GainNode | null = null;

  constructor() {
    // Lazy load when user interacts
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.setupMaster();
      this.setupEngine();
      this.setupScreech();
      this.setupGrind();
      this.setupHorn();
    } catch (e) {
      console.error("Web Audio API not supported", e);
    }
  }

  private setupMaster() {
    if (!this.ctx) return;
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  private setupEngine() {
    if (!this.ctx || !this.masterGain) return;

    // 1. Oscillators
    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc1.type = 'sawtooth';

    this.engineOsc2 = this.ctx.createOscillator();
    this.engineOsc2.type = 'triangle';

    // 2. Cylinder firing modulation (LFO)
    this.cylinderMod = this.ctx.createOscillator();
    this.cylinderMod.type = 'sawtooth';
    this.cylinderMod.frequency.setValueAtTime(8, this.ctx.currentTime);

    this.cylinderModGain = this.ctx.createGain();
    this.cylinderModGain.gain.setValueAtTime(0.15, this.ctx.currentTime);

    // 3. Engine dynamic lowpass filter
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.Q.setValueAtTime(2.0, this.ctx.currentTime);

    // 4. Engine Gain
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.setValueAtTime(0, this.ctx.currentTime);

    // Connections
    this.cylinderMod.connect(this.cylinderModGain);
    this.cylinderModGain.connect(this.engineGain.gain);

    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.engineOsc1.start();
    this.engineOsc2.start();
    this.cylinderMod.start();
  }

  private setupScreech() {
    if (!this.ctx || !this.masterGain) return;

    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    this.screechNoise = this.ctx.createBufferSource();
    this.screechNoise.buffer = noiseBuffer;
    this.screechNoise.loop = true;

    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.setValueAtTime(1100, this.ctx.currentTime);
    this.screechFilter.Q.setValueAtTime(3.0, this.ctx.currentTime);

    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.setValueAtTime(0, this.ctx.currentTime);

    this.screechNoise.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.masterGain);

    this.screechNoise.start();
  }

  // Continuous gear grind source (gain modulated live)
  private setupGrind() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 1 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    this.grindNoise = this.ctx.createBufferSource();
    this.grindNoise.buffer = noiseBuffer;
    this.grindNoise.loop = true;

    // Grind = metallic ringing band ~2.5kHz with high Q
    this.grindFilter = this.ctx.createBiquadFilter();
    this.grindFilter.type = 'bandpass';
    this.grindFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
    this.grindFilter.Q.setValueAtTime(8.0, this.ctx.currentTime);

    this.grindGain = this.ctx.createGain();
    this.grindGain.gain.setValueAtTime(0, this.ctx.currentTime);

    this.grindNoise.connect(this.grindFilter);
    this.grindFilter.connect(this.grindGain);
    this.grindGain.connect(this.masterGain);

    this.grindNoise.start();
  }

  /** Continuously update grind volume — call every frame with 0..1 intensity */
  updateGrind(intensity: number) {
    if (!this.ctx || !this.grindGain || this.isMuted) return;
    const vol = Math.max(0, Math.min(0.35, intensity * 0.35));
    this.grindGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.03);
    // Slight pitch wobble for realism
    if (this.grindFilter) {
      this.grindFilter.frequency.setTargetAtTime(2200 + intensity * 600, this.ctx.currentTime, 0.05);
    }
  }

  // Update real-time engine rev audio
  updateEngine(rpm: number, throttle: number, isEngineOn: boolean, speed: number, isBogging: boolean) {
    if (!this.ctx) return;
    if (this.isMuted) {
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
      return;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (!isEngineOn) {
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
      return;
    }

    const baseFreq = 32;
    const rpmFactor = Math.max(0, Math.min(1, rpm / 8000));

    const osc1Freq = baseFreq + rpmFactor * 130;
    const osc2Freq = (baseFreq * 1.5) + rpmFactor * 260;

    if (this.engineOsc1 && this.engineOsc2 && this.cylinderMod && this.engineFilter && this.engineGain) {
      this.engineOsc1.frequency.setTargetAtTime(osc1Freq, this.ctx.currentTime, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(osc2Freq, this.ctx.currentTime, 0.05);

      const cylinderRate = 4 + rpmFactor * 35;
      this.cylinderMod.frequency.setTargetAtTime(cylinderRate, this.ctx.currentTime, 0.05);

      const cutoff = 250 + (throttle * 300) + (rpmFactor * 1200);
      this.engineFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.05);

      let baseGain = 0.2 + (throttle * 0.35) + (rpmFactor * 0.25);

      // Engine bog: stutter volume and add crackling
      if (isBogging) {
        const stutter = 0.5 + 0.5 * Math.sin(this.ctx.currentTime * 40);
        baseGain *= 0.4 + 0.4 * stutter;
      }

      this.engineGain.gain.setTargetAtTime(baseGain, this.ctx.currentTime, 0.08);
    }
  }

  // Update dynamic tire drift screech volume & frequency
  updateScreech(slipSpeed: number) {
    if (!this.ctx || !this.screechGain || !this.screechFilter || this.isMuted) return;

    if (slipSpeed < 0.15) {
      this.screechGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
      return;
    }

    const volume = Math.min(0.25, slipSpeed * 0.12);
    this.screechGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.05);

    const centerFreq = 1000 + Math.min(600, slipSpeed * 40);
    this.screechFilter.frequency.setTargetAtTime(centerFreq, this.ctx.currentTime, 0.05);
  }

  // Trigger engine crank starting sound
  playStarter() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    this.init();

    const now = this.ctx.currentTime;

    const clickOsc = this.ctx.createOscillator();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(65, now);

    const clickGain = this.ctx.createGain();
    clickGain.gain.setValueAtTime(0.4, now);
    clickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

    const crankLFO = this.ctx.createOscillator();
    crankLFO.type = 'sawtooth';
    crankLFO.frequency.setValueAtTime(9, now);

    const crankLFOGain = this.ctx.createGain();
    crankLFOGain.gain.setValueAtTime(25, now);

    crankLFO.connect(crankLFOGain);
    crankLFOGain.connect(clickOsc.frequency);

    clickOsc.connect(clickGain);
    clickGain.connect(this.masterGain);

    crankLFO.start(now);
    clickOsc.start(now);

    crankLFO.stop(now + 0.7);
    clickOsc.stop(now + 0.7);
  }

  // Play clunk gear change sound
  playGearShift() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const shiftOsc = this.ctx.createOscillator();
    shiftOsc.type = 'triangle';
    shiftOsc.frequency.setValueAtTime(140, now);
    shiftOsc.frequency.exponentialRampToValueAtTime(45, now + 0.08);

    const shiftGain = this.ctx.createGain();
    shiftGain.gain.setValueAtTime(0.35, now);
    shiftGain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);

    shiftOsc.connect(shiftGain);
    shiftGain.connect(this.masterGain);

    shiftOsc.start(now);
    shiftOsc.stop(now + 0.1);
  }

  // Sudden physical collision crash sound
  playCrash(intensity: number) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const volume = Math.min(0.8, intensity * 0.4);

    // 1. Metal rumble (low freq)
    const rumbleOsc = this.ctx.createOscillator();
    rumbleOsc.type = 'sawtooth';
    rumbleOsc.frequency.setValueAtTime(100, now);
    rumbleOsc.frequency.linearRampToValueAtTime(30, now + 0.4);

    const rumbleGain = this.ctx.createGain();
    rumbleGain.gain.setValueAtTime(volume * 0.6, now);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    rumbleOsc.connect(rumbleGain);
    rumbleGain.connect(this.masterGain);

    rumbleOsc.start(now);
    rumbleOsc.stop(now + 0.5);

    // 2. High impact snap noise
    const noiseBuffer = this.ctx.createBuffer(1, 0.3 * this.ctx.sampleRate, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(500, now);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(volume * 0.8, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    noiseSource.start(now);
    noiseSource.stop(now + 0.32);
  }

  // ============================================================
  // DISTINCT STALL SPUTTER — not a crash
  // Engine dies with rapid cylinder misfires + low thud clunk
  // ============================================================
  playStall() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    // 3-4 rapid misfire pops decreasing in pitch
    const pops = [0.0, 0.07, 0.14, 0.22];
    pops.forEach((offset, idx) => {
      const t = now + offset;
      const osc = this.ctx!.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(180 - idx * 30, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.05);

      const g = this.ctx!.createGain();
      const vol = 0.25 - idx * 0.04;
      g.gain.setValueAtTime(Math.max(0.05, vol), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);

      osc.connect(g);
      g.connect(this.masterGain!);

      osc.start(t);
      osc.stop(t + 0.08);
    });

    // Final low thud clunk (engine stops rotating)
    const thudOsc = this.ctx.createOscillator();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(70, now + 0.28);
    thudOsc.frequency.exponentialRampToValueAtTime(28, now + 0.5);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(0.4, now + 0.28);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    thudOsc.connect(thudGain);
    thudGain.connect(this.masterGain);

    thudOsc.start(now + 0.28);
    thudOsc.stop(now + 0.6);
  }

  // ============================================================
  // CLUTCH DUMP JERK — short clunk when clutch dumped too fast
  // ============================================================
  playClutchDump() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + 0.15);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(g);
    g.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.22);
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.4, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  getMuteState() {
    return this.isMuted;
  }

  // ============================================================
  // HORN — dual-tone steady horn (400Hz + 500Hz)
  // ============================================================
  private setupHorn() {
    if (!this.ctx || !this.masterGain) return;
    this.hornOsc1 = this.ctx.createOscillator();
    this.hornOsc1.type = 'sawtooth';
    this.hornOsc1.frequency.setValueAtTime(400, this.ctx.currentTime);

    this.hornOsc2 = this.ctx.createOscillator();
    this.hornOsc2.type = 'square';
    this.hornOsc2.frequency.setValueAtTime(500, this.ctx.currentTime);

    this.hornGain = this.ctx.createGain();
    this.hornGain.gain.setValueAtTime(0, this.ctx.currentTime);

    this.hornOsc1.connect(this.hornGain);
    this.hornOsc2.connect(this.hornGain);
    this.hornGain.connect(this.masterGain);

    this.hornOsc1.start();
    this.hornOsc2.start();
  }

  updateHorn(active: boolean) {
    if (!this.ctx || !this.hornGain || this.isMuted) return;
    const target = active ? 0.25 : 0;
    this.hornGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.02);
  }

  // ============================================================
  // TURN SIGNAL TICKER — metronome-like tick every 0.4s
  // ============================================================
  updateSignal(signal: 'OFF' | 'LEFT' | 'RIGHT' | 'HAZARD', dt: number) {
    if (this.isMuted) return;
    if (signal === 'OFF') {
      this.signalTimer = 0;
      this.signalActive = 'OFF';
      return;
    }
    if (signal !== this.signalActive) {
      this.signalActive = signal;
      this.signalTimer = 0;
    }
    this.signalTimer -= dt;
    if (this.signalTimer <= 0) {
      this.signalTimer = 0.4;
      this.playSignalTick();
    }
  }

  private playSignalTick() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  // ============================================================
  // WARNING BEEP — for seatbelt / door / low-fuel / overheating
  // ============================================================
  playWarningBeep() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  // ============================================================
  // DOOR OPEN/CLOSE SOUND
  // ============================================================
  playDoor(open: boolean) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(open ? 220 : 320, now);
    osc.frequency.exponentialRampToValueAtTime(open ? 110 : 180, now + 0.25);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  // ============================================================
  // WIPER SWISH — for rain weather
  // ============================================================
  playWiperSwipe() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const bufferSize = 0.18 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(700, now);
    filter.Q.setValueAtTime(2, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.2);
  }

  // ============================================================
  // PEDESTRIAN HIT / NPC COLLISION — different crash tone
  // ============================================================
  playPedestrianHit() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    // Soft thud
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  // ============================================================
  // REFUEL — pump nozzle click + fuel flow hiss
  // ============================================================
  playRefuel() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    // Click
    const click = this.ctx.createOscillator();
    click.type = 'square';
    click.frequency.setValueAtTime(900, now);
    const clickG = this.ctx.createGain();
    clickG.gain.setValueAtTime(0.12, now);
    clickG.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    click.connect(clickG);
    clickG.connect(this.masterGain);
    click.start(now);
    click.stop(now + 0.07);
  }

  // ============================================================
  // RED-LIGHT VIOLATION ALARM
  // ============================================================
  playRedLightAlarm() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.18;
      const osc = this.ctx!.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(440, t + 0.12);
      const g = this.ctx!.createGain();
      g.gain.setValueAtTime(0.2, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.16);
    }
  }
}

export const carAudio = new CarAudioEngine();
