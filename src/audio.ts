/**
 * Real-time sound synthesis for the car simulator using Web Audio API.
 * Synthesizes engine cylinder firing, tire screeches, starter motor, and crash impacts.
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

  // Starter motor nodes
  private starterOsc: OscillatorNode | null = null;
  private starterGain: GainNode | null = null;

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
    // Low frequency amplitude modulation creates the characteristic individual cylinder fire pulses
    this.cylinderMod = this.ctx.createOscillator();
    this.cylinderMod.type = 'sawtooth';
    this.cylinderMod.frequency.setValueAtTime(8, this.ctx.currentTime); // 8 Hz rumble

    this.cylinderModGain = this.ctx.createGain();
    this.cylinderModGain.gain.setValueAtTime(0.15, this.ctx.currentTime);

    // 3. Engine dynamic lowpass filter (muffles at idle, brightens under load)
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.Q.setValueAtTime(2.0, this.ctx.currentTime);

    // 4. Engine Gain
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.setValueAtTime(0, this.ctx.currentTime); // start quiet

    // Connections
    this.cylinderMod.connect(this.cylinderModGain);
    this.cylinderModGain.connect(this.engineGain.gain); // Modulate volume

    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    // Start oscillators
    this.engineOsc1.start();
    this.engineOsc2.start();
    this.cylinderMod.start();
  }

  private setupScreech() {
    if (!this.ctx || !this.masterGain) return;

    // Generate white noise buffer
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    this.screechNoise = this.ctx.createBufferSource();
    this.screechNoise.buffer = noiseBuffer;
    this.screechNoise.loop = true;

    // Screech high-pitch filter (drifting tires squeal in a bandpass around 900-1400Hz)
    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.setValueAtTime(1100, this.ctx.currentTime);
    this.screechFilter.Q.setValueAtTime(3.0, this.ctx.currentTime);

    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.setValueAtTime(0, this.ctx.currentTime);

    // Connect screech
    this.screechNoise.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.masterGain);

    this.screechNoise.start();
  }

  // Update real-time engine rev audio
  updateEngine(rpm: number, throttle: number, isEngineOn: boolean, speed: number) {
    if (!this.ctx || this.isMuted) return;
    this.init(); // Auto fallback if not initialized

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (!isEngineOn) {
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
      return;
    }

    // Map RPM (1000 - 8000) to fundamental frequencies
    const baseFreq = 32; // Low bass note
    const rpmFactor = rpm / 8000;
    
    const osc1Freq = baseFreq + rpmFactor * 130; // 32Hz to 162Hz
    const osc2Freq = (baseFreq * 1.5) + rpmFactor * 260; // harmonic layer

    if (this.engineOsc1 && this.engineOsc2 && this.cylinderMod && this.engineFilter && this.engineGain) {
      this.engineOsc1.frequency.setTargetAtTime(osc1Freq, this.ctx.currentTime, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(osc2Freq, this.ctx.currentTime, 0.05);
      
      // Dynamic cylinder modulation rate (increases with RPM)
      const cylinderRate = 4 + rpmFactor * 35; // 4Hz to 39Hz cylinder fires
      this.cylinderMod.frequency.setTargetAtTime(cylinderRate, this.ctx.currentTime, 0.05);

      // Lowpass cutoff matches throttle load for throaty sound when floored
      const cutoff = 250 + (throttle * 300) + (rpmFactor * 1200);
      this.engineFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.05);

      // Volume based on RPM and engine activity
      const baseGain = 0.2 + (throttle * 0.35) + (rpmFactor * 0.25);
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

    // Slip speed represents lateral sliding velocity
    const volume = Math.min(0.25, slipSpeed * 0.12);
    this.screechGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.05);

    // Squeal pitch shifting slightly with high slip speed
    const centerFreq = 1000 + Math.min(600, slipSpeed * 40);
    this.screechFilter.frequency.setTargetAtTime(centerFreq, this.ctx.currentTime, 0.05);
  }

  // Trigger engine crank starting sound
  playStarter() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    this.init();

    // Create a rhythmic sequence of mechanical starting clicks
    const now = this.ctx.currentTime;
    
    const clickOsc = this.ctx.createOscillator();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(65, now);

    const clickGain = this.ctx.createGain();
    clickGain.gain.setValueAtTime(0.4, now);
    clickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

    // Mechanical vibrato LFO
    const crankLFO = this.ctx.createOscillator();
    crankLFO.type = 'sawtooth';
    crankLFO.frequency.setValueAtTime(9, now); // starter motor rhythm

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

  // Play sudden physical collision crash sound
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
}

export const carAudio = new CarAudioEngine();
