import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { carAudio } from '../audio';
import {
  TRACK_POINTS, generateObstacles, getCheckpoints, PHYSICS, GEAR_RATIOS,
  REDLINE_RPM, IDLE_RPM, MAX_RPM, STALL_RPM, BOG_RPM, CRANK_RPM,
  FLYWHEEL_INERTIA, ENGINE_BRAKING_TORQUE,
  CLUTCH_BITING_START, CLUTCH_BITING_END,
  REVERSE_LOCKOUT_SPEED_KMH,
  INPUT_RAMP, WHEEL_RADIUS,
  getWeatherModifier, getTorqueMultiplier, getClutchEngagement,
  wheelSpeedToEngineRpm,
  ObstacleData, TrackCheckpoint, FINAL_DRIVE,
  FUEL_CONSUMPTION_RATE, FUEL_CONSUMPTION_THROTTLE, FUEL_CONSUMPTION_RPM_FACTOR,
  FUEL_LOW_THRESHOLD, FUEL_REFUEL_RATE, FUEL_REFUEL_RADIUS,
  ENGINE_TEMP_AMBIENT, ENGINE_TEMP_OVERHEAT, ENGINE_TEMP_CRITICAL,
  TRAFFIC_LIGHT_GREEN_TIME, TRAFFIC_LIGHT_YELLOW_TIME, TRAFFIC_LIGHT_RED_TIME,
  TRAFFIC_LIGHT_POSITIONS, TRAFFIC_LIGHT_DETECTION_RADIUS,
  FUEL_STATIONS, DAY_DURATION_SEC,
  NPC_CAR_COUNT, PEDESTRIAN_COUNT, BIRD_COUNT, CLOUD_COUNT, MOUNTAIN_COUNT,
  getEngineTempDelta, updateNPCCar,
} from '../physics';
import { ROAD_HALF_WIDTH, distanceToRoad, roadStrip, trackCurve } from '../road';
import {
  generateBuildings, generateTrees, generateStreetLamps, generateRoadSigns,
  spawnNPCCars, spawnPedestrians, spawnBirds,
  generateClouds, generateMountains, getLakes, getParks,
  getNearestSpeedLimit, getNearestTrafficLight, getNearestFuelStation,
} from '../environment';
import {
  makeAsphaltTexture, makeGrassTexture, makeBuildingTexture,
  makeSkyTexture, makeConcreteTexture, makeWaterTexture, makeDirtTexture,
} from '../textures';
import { CarState, GameStats, WeatherType, TimeOfDay, NPCCar, Pedestrian, BirdData, TrafficLightState } from '../types';

interface GameCanvasProps {
  carState: CarState;
  setCarState: React.Dispatch<React.SetStateAction<CarState>>;
  stats: GameStats;
  setStats: React.Dispatch<React.SetStateAction<GameStats>>;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  carState,
  setCarState,
  stats,
  setStats,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Keyboard state
  const keysPressed = useRef<Record<string, boolean>>({});

  // Track latest car state for the animation loop closure
  const carStateRef = useRef<CarState>(carState);
  useEffect(() => {
    carStateRef.current = carState;
  }, [carState]);

  // High performance physics refs
  const isEngineOnRef = useRef<boolean>(carState.isEngineOn);
  const isStalledRef = useRef<boolean>(carState.isStalled);
  const isBoggingRef = useRef<boolean>(false);
  const isGrindingRef = useRef<boolean>(false);
  const isCrankingRef = useRef<boolean>(false);
  const carRpmRef = useRef<number>(carState.rpm);
  const carGearRef = useRef<number>(carState.gear);

  // New systems refs
  const fuelRef = useRef<number>(carState.fuel);
  const engineTempRef = useRef<number>(carState.engineTemp);
  const headlightsOnRef = useRef<boolean>(false);
  const highBeamOnRef = useRef<boolean>(false);
  const turnSignalRef = useRef<'OFF' | 'LEFT' | 'RIGHT' | 'HAZARD'>('OFF');
  const seatbeltOnRef = useRef<boolean>(false);
  const doorClosedRef = useRef<boolean>(false);
  const hornActiveRef = useRef<boolean>(false);
  const wipersOnRef = useRef<boolean>(false);
  const odometerRef = useRef<number>(0);
  const tripMeterRef = useRef<number>(0);
  const handbrakeEngagedRef = useRef<boolean>(true);

  // Analog input refs
  const throttleInputRef = useRef<number>(0);
  const brakeInputRef = useRef<number>(0);
  const clutchInputRef = useRef<number>(0);
  const autoClutchRef = useRef<number>(0);
  const grindingTimerRef = useRef<number>(0);

  // Wiper / signal timers
  const wiperTimerRef = useRef<number>(0);
  const signalBlinkRef = useRef<number>(0);
  const warningBeepTimerRef = useRef<number>(0);
  const redLightViolationTimerRef = useRef<number>(0);

  // Day/night cycle timer
  const dayTimeRef = useRef<number>(0);

  useEffect(() => {
    isEngineOnRef.current = carState.isEngineOn;
    isStalledRef.current = carState.isStalled;
    carRpmRef.current = carState.rpm;
    carGearRef.current = carState.gear;
  }, []);

  const statsRef = useRef<GameStats>(stats);
  useEffect(() => {
    statsRef.current = stats;
  }, [stats]);

  // Game/Physics Loop Refs
  const clockRef = useRef<THREE.Clock>(new THREE.Clock());
  const carPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.4, 0));
  const carVel = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const carHeading = useRef<number>(Math.PI);
  const carYawRate = useRef<number>(0);
  const steeringInput = useRef<number>(0);
  const isCranking = useRef<boolean>(false);
  const currentCheckpoints = useRef<TrackCheckpoint[]>(getCheckpoints());
  const obstacleList = useRef<ObstacleData[]>(generateObstacles());
  const damageWobble = useRef<number>(0);

  // Spline curve (used for NPC navigation)
  const splineCurveRef = useRef<THREE.CatmullRomCurve3>(trackCurve);

  // NPC / Pedestrian / Bird state
  const npcCarsRef = useRef<NPCCar[]>([]);
  const pedestriansRef = useRef<Pedestrian[]>([]);
  const birdsRef = useRef<BirdData[]>([]);
  const trafficLightsRef = useRef<TrafficLightState[]>([]);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const mainCameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cameraLookTargetRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const carMeshRef = useRef<THREE.Group | null>(null);
  const wheelFLRef = useRef<THREE.Object3D | null>(null);
  const wheelFRRef = useRef<THREE.Object3D | null>(null);
  const wheelRLRef = useRef<THREE.Object3D | null>(null);
  const wheelRRRef = useRef<THREE.Object3D | null>(null);
  const steeringWheelMeshRef = useRef<THREE.Object3D | null>(null);
  const shifterMeshRef = useRef<THREE.Object3D | null>(null);
  const headlightsRef = useRef<THREE.SpotLight[]>([]);
  const headlightMeshesRef = useRef<THREE.Mesh[]>([]);
  const brakeLightsRef = useRef<THREE.Mesh[]>([]);
  const reverseLightsRef = useRef<THREE.Mesh[]>([]);
  const turnSignalFLRef = useRef<THREE.Mesh | null>(null);
  const turnSignalFRRef = useRef<THREE.Mesh | null>(null);
  const turnSignalRLRef = useRef<THREE.Mesh | null>(null);
  const turnSignalRRRef = useRef<THREE.Mesh | null>(null);
  const rainSystemRef = useRef<THREE.Points | null>(null);
  const snowSystemRef = useRef<THREE.Points | null>(null);
  const smokeParticlesRef = useRef<THREE.Group | null>(null);
  const sparkParticlesRef = useRef<THREE.Group | null>(null);
  const skidmarksGroupRef = useRef<THREE.Group | null>(null);

  // Sun/moon references
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const fillLightRef = useRef<THREE.DirectionalLight | null>(null);
  const skyMeshRef = useRef<THREE.Mesh | null>(null);
  const moonRef = useRef<THREE.Mesh | null>(null);
  const sunRef = useRef<THREE.Mesh | null>(null);

  // NPC meshes (live updated)
  const npcMeshesRef = useRef<THREE.Group[]>([]);
  // Pedestrian meshes
  const pedestrianMeshesRef = useRef<THREE.Group[]>([]);
  // Bird meshes
  const birdMeshesRef = useRef<THREE.Group[]>([]);
  // Traffic light meshes
  const trafficLightMeshesRef = useRef<THREE.Group[]>([]);
  // Lamp meshes (turn on at night)
  const streetLampMeshesRef = useRef<THREE.PointLight[]>([]);
  // Cloud meshes (drift across sky)
  const cloudMeshesRef = useRef<THREE.Group[]>([]);
  // Lake meshes (reflective water planes)
  const lakeMeshesRef = useRef<THREE.Mesh[]>([]);

  // Dynamic obstacle & checkpoint meshes
  const obstacleMeshesRef = useRef<THREE.Mesh[]>([]);
  const checkpointMeshesRef = useRef<THREE.Mesh[]>([]);

  // ============================================================
  // SCENE SETUP & ANIMATION LOOP
  // ============================================================
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const weatherMod = getWeatherModifier(stats.weather);
    // Sky gradient sphere (large inverted sphere with gradient texture)
    const skyColors = stats.weather === 'NIGHT'
      ? { top: '#020817', bottom: '#1a1f3a' }
      : stats.weather === 'SNOWY'
      ? { top: '#6b7a8c', bottom: '#aab4c0' }
      : stats.weather === 'RAINY'
      ? { top: '#2a3038', bottom: '#5a6470' }
      : stats.weather === 'FOGGY'
      ? { top: '#8a8d91', bottom: '#b5b8bc' }
      : { top: '#3a7bd5', bottom: '#c2d4e6' };
    const skyTex = makeSkyTexture(skyColors.top, skyColors.bottom);
    const skyGeo = new THREE.SphereGeometry(1800, 32, 16);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyMesh);
    skyMeshRef.current = skyMesh;
    scene.background = new THREE.Color(weatherMod.weatherEffectColor);
    scene.fog = new THREE.FogExp2(weatherMod.weatherEffectColor, stats.weather === 'FOGGY' ? 0.025 : 0.002);

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    rendererRef.current = renderer;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 4000);
    mainCameraRef.current = camera;

    // Hemisphere light (sky + ground bounce) — stronger for visible building backs
    const hemi = new THREE.HemisphereLight(0xb8d0ff, 0x5a4a30, 0.85);
    scene.add(hemi);
    hemiLightRef.current = hemi;

    // Ambient + Sun
    const ambient = new THREE.AmbientLight(0xffffff, Math.max(0.55, weatherMod.ambientLight));
    scene.add(ambient);
    ambientLightRef.current = ambient;

    const sunLight = new THREE.DirectionalLight(0xfff4d8, Math.max(0.85, weatherMod.sunIntensity));
    sunLight.position.set(100, 150, 50);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 600;
    const d = 180;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0003;
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    // Soft fill light from opposite side (kills the "black wall" on shadow side of buildings)
    const fillLight = new THREE.DirectionalLight(0xc8d6ff, 0.35);
    fillLight.position.set(-100, 80, -50);
    scene.add(fillLight);
    fillLightRef.current = fillLight;

    // Sun & Moon visual spheres
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(15, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffee88, fog: false })
    );
    sunMesh.position.set(300, 200, -200);
    scene.add(sunMesh);
    sunRef.current = sunMesh;

    const moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(10, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xddeeff, fog: false })
    );
    moonMesh.position.set(-300, 200, -200);
    moonMesh.visible = false;
    scene.add(moonMesh);
    moonRef.current = moonMesh;

    // Build environment
    buildEnvironment(scene);
    buildCarModel(scene);

    // Particles
    const smokeGroup = new THREE.Group();
    scene.add(smokeGroup);
    smokeParticlesRef.current = smokeGroup;

    const sparkGroup = new THREE.Group();
    scene.add(sparkGroup);
    sparkParticlesRef.current = sparkGroup;

    const skidmarksGroup = new THREE.Group();
    scene.add(skidmarksGroup);
    skidmarksGroupRef.current = skidmarksGroup;

    // Spawn NPCs, pedestrians, birds
    npcCarsRef.current = spawnNPCCars(splineCurveRef.current, NPC_CAR_COUNT);
    npcCarsRef.current.forEach(npc => {
      const mesh = buildNPCMesh(npc);
      scene.add(mesh);
      npcMeshesRef.current.push(mesh);
    });

    pedestriansRef.current = spawnPedestrians(PEDESTRIAN_COUNT);
    pedestriansRef.current.forEach(ped => {
      const mesh = buildPedestrianMesh(ped);
      scene.add(mesh);
      pedestrianMeshesRef.current.push(mesh);
    });

    birdsRef.current = spawnBirds(BIRD_COUNT);
    birdsRef.current.forEach(b => {
      const mesh = buildBirdMesh();
      scene.add(mesh);
      birdMeshesRef.current.push(mesh);
    });

    // Initialize traffic lights
    trafficLightsRef.current = TRAFFIC_LIGHT_POSITIONS.map((p, idx) => ({
      position: { x: p.x, z: p.z },
      state: idx % 2 === 0 ? 'GREEN' : 'RED',
      timer: idx % 2 === 0 ? TRAFFIC_LIGHT_GREEN_TIME : TRAFFIC_LIGHT_RED_TIME,
    }));
    trafficLightsRef.current.forEach(tl => {
      const mesh = buildTrafficLightMesh(tl);
      scene.add(mesh);
      trafficLightMeshesRef.current.push(mesh);
    });

    // Rain & snow systems
    if (stats.weather === 'RAINY') buildRainSystem(scene);
    if (stats.weather === 'SNOWY') buildSnowSystem(scene);

    clockRef.current.start();

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      if (mainCameraRef.current && rendererRef.current) {
        mainCameraRef.current.aspect = width / height;
        mainCameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
      }
    });
    resizeObserver.observe(containerRef.current);

    let animationFrameId = requestAnimationFrame(animate);

    function animate() {
      updatePhysics();
      updateVisuals();
      if (rendererRef.current && sceneRef.current && mainCameraRef.current) {
        rendererRef.current.render(sceneRef.current, mainCameraRef.current);
      }
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (rendererRef.current) rendererRef.current.dispose();
      carAudio.updateScreech(0);
      carAudio.updateHorn(false);
    };
  }, [stats.weather]);

  // Handle weather changes in real time
  useEffect(() => {
    if (!sceneRef.current) return;
    const weatherMod = getWeatherModifier(stats.weather);
    sceneRef.current.background = new THREE.Color(weatherMod.weatherEffectColor);
    sceneRef.current.fog = new THREE.FogExp2(weatherMod.weatherEffectColor, stats.weather === 'FOGGY' ? 0.025 : 0.002);

    // Update sky gradient on weather change
    if (skyMeshRef.current) {
      const skyColors = stats.weather === 'NIGHT'
        ? { top: '#020817', bottom: '#1a1f3a' }
        : stats.weather === 'SNOWY'
        ? { top: '#6b7a8c', bottom: '#aab4c0' }
        : stats.weather === 'RAINY'
        ? { top: '#2a3038', bottom: '#5a6470' }
        : stats.weather === 'FOGGY'
        ? { top: '#8a8d91', bottom: '#b5b8bc' }
        : { top: '#3a7bd5', bottom: '#c2d4e6' };
      const skyTex = makeSkyTexture(skyColors.top, skyColors.bottom);
      (skyMeshRef.current.material as THREE.MeshBasicMaterial).map = skyTex;
      (skyMeshRef.current.material as THREE.MeshBasicMaterial).needsUpdate = true;
    }

    if (ambientLightRef.current) ambientLightRef.current.intensity = Math.max(0.55, weatherMod.ambientLight);
    if (sunLightRef.current) sunLightRef.current.intensity = Math.max(0.85, weatherMod.sunIntensity);
    if (hemiLightRef.current) {
      // Boost hemi in low-light weathers so buildings don't go black
      hemiLightRef.current.intensity = (stats.weather === 'NIGHT') ? 0.4 : 0.85;
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = (stats.weather === 'NIGHT') ? 0.15 : 0.35;
    }

    if (stats.weather === 'RAINY') {
      if (!rainSystemRef.current && sceneRef.current) buildRainSystem(sceneRef.current);
    } else {
      if (rainSystemRef.current && sceneRef.current) {
        sceneRef.current.remove(rainSystemRef.current);
        rainSystemRef.current = null;
      }
    }

    if (stats.weather === 'SNOWY') {
      if (!snowSystemRef.current && sceneRef.current) buildSnowSystem(sceneRef.current);
    } else {
      if (snowSystemRef.current && sceneRef.current) {
        sceneRef.current.remove(snowSystemRef.current);
        snowSystemRef.current = null;
      }
    }
  }, [stats.weather]);

  // ============================================================
  // KEYBOARD HANDLING
  // ============================================================
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysPressed.current[e.key] = true;
      keysPressed.current[key] = true;

      if (key === 'i') {
        if (isCrankingRef.current) return;
        if (isEngineOnRef.current) {
          isEngineOnRef.current = false;
          carRpmRef.current = 0;
          setCarState(prev => ({ ...prev, isEngineOn: false, rpm: 0 }));
        } else {
          startEngineSequence();
        }
      }

      if (key === 'c') {
        setStats(prev => {
          let nextView: 'CHASE' | 'COCKPIT' | 'BUMPER' | 'DRONE' = 'CHASE';
          if (prev.cameraView === 'CHASE') nextView = 'COCKPIT';
          else if (prev.cameraView === 'COCKPIT') nextView = 'BUMPER';
          else if (prev.cameraView === 'BUMPER') nextView = 'DRONE';
          return { ...prev, cameraView: nextView };
        });
      }

      if (key === 'q') attemptGearShift(-1);
      if (key === 'e') attemptGearShift(+1);
      if (key === 'r') resetCar();

      // NEW: Lights toggle
      if (key === 'l') {
        headlightsOnRef.current = !headlightsOnRef.current;
        if (!headlightsOnRef.current) highBeamOnRef.current = false;
        setCarState(prev => ({ ...prev, headlightsOn: headlightsOnRef.current, highBeamOn: highBeamOnRef.current }));
      }
      // High-beam toggle (only if headlights on)
      if (key === 'k') {
        if (headlightsOnRef.current) {
          highBeamOnRef.current = !highBeamOnRef.current;
          setCarState(prev => ({ ...prev, highBeamOn: highBeamOnRef.current }));
        }
      }
      // Horn (handled in physics loop, but toggle once on keydown for instant feedback)
      if (key === 'h') {
        hornActiveRef.current = true;
        setCarState(prev => ({ ...prev, hornActive: true }));
      }
      // Turn signals — Z = left, X = right, double-tap = hazard
      if (key === 'z') {
        turnSignalRef.current = turnSignalRef.current === 'LEFT' ? 'OFF' : 'LEFT';
        setCarState(prev => ({ ...prev, turnSignal: turnSignalRef.current }));
      }
      if (key === 'x') {
        turnSignalRef.current = turnSignalRef.current === 'RIGHT' ? 'OFF' : 'RIGHT';
        setCarState(prev => ({ ...prev, turnSignal: turnSignalRef.current }));
      }
      // Hazard lights (double-X)
      if (key === 'j') {
        turnSignalRef.current = turnSignalRef.current === 'HAZARD' ? 'OFF' : 'HAZARD';
        setCarState(prev => ({ ...prev, turnSignal: turnSignalRef.current }));
      }
      // Seatbelt
      if (key === 'b') {
        seatbeltOnRef.current = !seatbeltOnRef.current;
        carAudio.playDoor(false);
        setCarState(prev => ({ ...prev, seatbeltOn: seatbeltOnRef.current }));
      }
      // Door
      if (key === 'f') {
        doorClosedRef.current = !doorClosedRef.current;
        carAudio.playDoor(!doorClosedRef.current);
        setCarState(prev => ({ ...prev, doorClosed: doorClosedRef.current, isDoorOpen: !doorClosedRef.current }));
      }
      // Wipers
      if (key === 'v') {
        wipersOnRef.current = !wipersOnRef.current;
        setCarState(prev => ({ ...prev, wipersOn: wipersOnRef.current }));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
      keysPressed.current[e.key.toLowerCase()] = false;
      const key = e.key.toLowerCase();
      if (key === 'h') {
        hornActiveRef.current = false;
        setCarState(prev => ({ ...prev, hornActive: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // ============================================================
  // GEAR SHIFT LOGIC
  // ============================================================
  const attemptGearShift = (direction: -1 | 1) => {
    const currentGear = carGearRef.current;
    const nextGear = Math.max(-1, Math.min(6, currentGear + direction));
    if (nextGear === currentGear) return;

    const isManualMode = statsRef.current.clutchInputActive;
    const isClutchKey = keysPressed.current['Shift'] || keysPressed.current['shift'];
    const clutchDown = isManualMode ? isClutchKey : (autoClutchRef.current > 0.5);

    if (nextGear === -1) {
      const speed = carVel.current.length() * 3.6;
      if (speed > REVERSE_LOCKOUT_SPEED_KMH) {
        grindingTimerRef.current = 0.4;
        isGrindingRef.current = true;
        carAudio.updateGrind(0.8);
        return;
      }
    }

    if (isManualMode && !clutchDown && isEngineOnRef.current) {
      grindingTimerRef.current = 0.35;
      isGrindingRef.current = true;
      carAudio.updateGrind(0.9);
      carRpmRef.current = Math.max(IDLE_RPM, carRpmRef.current + (Math.random() - 0.5) * 400);
      setCarState(prev => ({ ...prev, isGrinding: true }));
      return;
    }

    carAudio.playGearShift();

    let newRpm = carRpmRef.current;
    const forwardVelocity = carVel.current.dot(
      new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current))
    );

    if (nextGear === 0) {
      newRpm = Math.max(IDLE_RPM, carRpmRef.current);
    } else if (currentGear === 0) {
      const targetRpm = wheelSpeedToEngineRpm(forwardVelocity, nextGear);
      newRpm = Math.max(IDLE_RPM, Math.min(REDLINE_RPM, targetRpm));
    } else {
      const targetRpm = wheelSpeedToEngineRpm(forwardVelocity, nextGear);
      newRpm = Math.max(IDLE_RPM, Math.min(REDLINE_RPM, targetRpm));
    }

    carGearRef.current = nextGear;
    carRpmRef.current = newRpm;
    isGrindingRef.current = false;
    setCarState(prev => ({ ...prev, gear: nextGear, rpm: Math.round(newRpm), isGrinding: false }));
  };

  const startEngineSequence = () => {
    if (isCrankingRef.current) return;

    const isManualMode = statsRef.current.clutchInputActive;
    const isClutchKey = keysPressed.current['Shift'] || keysPressed.current['shift'];
    const currentGear = carGearRef.current;

    if (isManualMode && currentGear !== 0 && !isClutchKey) {
      isCrankingRef.current = true;
      isGrindingRef.current = true;
      grindingTimerRef.current = 0.3;
      carAudio.playStarter();
      carAudio.updateGrind(0.7);

      const dir = currentGear === -1 ? -1 : 1;
      const forwardVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
      carVel.current.addScaledVector(forwardVec, dir * 1.2);

      setTimeout(() => {
        isCrankingRef.current = false;
        isGrindingRef.current = false;
        carAudio.updateGrind(0);
        carAudio.playStall();
        isEngineOnRef.current = false;
        isStalledRef.current = true;
        carRpmRef.current = 0;
        setCarState(prev => ({ ...prev, isEngineOn: false, isStalled: true, rpm: 0, isCranking: false, isGrinding: false }));
      }, 500);
      return;
    }

    // Out of fuel check
    if (fuelRef.current <= 0) {
      warningBeep();
      return;
    }

    isCrankingRef.current = true;
    setCarState(prev => ({ ...prev, isCranking: true }));
    carAudio.playStarter();

    setTimeout(() => {
      isCrankingRef.current = false;
      const stillNoClutch = isManualMode &&
        carGearRef.current !== 0 &&
        !(keysPressed.current['Shift'] || keysPressed.current['shift']);

      if (stillNoClutch) {
        carAudio.playStall();
        const dir = carGearRef.current === -1 ? -1 : 1;
        const forwardVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
        carVel.current.addScaledVector(forwardVec, dir * 1.2);
        isEngineOnRef.current = false;
        isStalledRef.current = true;
        carRpmRef.current = 0;
        setCarState(prev => ({ ...prev, isEngineOn: false, isStalled: true, rpm: 0, isCranking: false }));
        return;
      }

      isEngineOnRef.current = true;
      isStalledRef.current = false;
      carRpmRef.current = IDLE_RPM;
      setCarState(prev => ({ ...prev, isEngineOn: true, rpm: IDLE_RPM, isStalled: false, isCranking: false }));
    }, 700);
  };

  const warningBeep = () => {
    carAudio.playWarningBeep();
  };

  const resetCar = () => {
    carPos.current.set(0, 0.4, 0);
    carVel.current.set(0, 0, 0);
    carHeading.current = Math.PI;
    carYawRate.current = 0;

    isEngineOnRef.current = false;
    isStalledRef.current = false;
    isBoggingRef.current = false;
    isGrindingRef.current = false;
    isCrankingRef.current = false;
    carRpmRef.current = 0;
    carGearRef.current = 0;

    throttleInputRef.current = 0;
    brakeInputRef.current = 0;
    clutchInputRef.current = 0;
    autoClutchRef.current = 0;
    grindingTimerRef.current = 0;

    fuelRef.current = 78;
    engineTempRef.current = ENGINE_TEMP_AMBIENT;
    headlightsOnRef.current = false;
    highBeamOnRef.current = false;
    turnSignalRef.current = 'OFF';
    seatbeltOnRef.current = false;
    doorClosedRef.current = false;
    hornActiveRef.current = false;
    wipersOnRef.current = false;
    odometerRef.current = 0;
    tripMeterRef.current = 0;
    handbrakeEngagedRef.current = true;

    carAudio.updateGrind(0);
    carAudio.updateScreech(0);
    carAudio.updateHorn(false);

    setCarState(prev => ({
      ...prev,
      speedKmh: 0,
      rpm: 0,
      gear: 0,
      isEngineOn: false,
      steeringAngle: 0,
      isDrifting: false,
      damage: 0,
      isStalled: false,
      isBogging: false,
      isGrinding: false,
      isCranking: false,
      clutchPosition: 0,
      throttleInput: 0,
      brakeInput: 0,
      clutchPressed: false,
      handbrakeActive: false,
      fuel: 78,
      engineTemp: ENGINE_TEMP_AMBIENT,
      headlightsOn: false,
      highBeamOn: false,
      turnSignal: 'OFF',
      seatbeltOn: false,
      doorClosed: false,
      hornActive: false,
      wipersOn: false,
      odometer: 0,
      tripMeter: 0,
      isOverheating: false,
      isLowFuel: false,
      isDoorOpen: true,
      isSeatbeltOff: true,
      isSpeeding: false,
      handbrakeEngaged: true,
    }));

    setStats(prev => ({
      ...prev,
      checkpointIdx: 0,
      isFinished: false,
      timer: 0,
      isStarted: false,
      pedestriansHit: 0,
      npcCollisions: 0,
      redLightsRun: 0,
    }));
  };

  // ============================================================
  // WEATHER PARTICLE SYSTEMS
  // ============================================================
  const buildRainSystem = (scene: THREE.Scene) => {
    const rainCount = 3500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(rainCount * 3);
    const velocities = new Float32Array(rainCount);

    for (let i = 0; i < rainCount * 3; i += 3) {
      positions[i] = Math.random() * 400 - 200;
      positions[i + 1] = Math.random() * 80 + 5;
      positions[i + 2] = Math.random() * 400 - 200;
      velocities[i / 3] = Math.random() * 25 + 20;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0x99aacc,
      size: 0.12,
      transparent: true,
      opacity: 0.45,
    });

    const rainPoints = new THREE.Points(geometry, material);
    scene.add(rainPoints);
    rainSystemRef.current = rainPoints;
    (rainPoints as any).velocities = velocities;
  };

  const buildSnowSystem = (scene: THREE.Scene) => {
    const snowCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(snowCount * 3);
    const velocities = new Float32Array(snowCount);

    for (let i = 0; i < snowCount * 3; i += 3) {
      positions[i] = Math.random() * 400 - 200;
      positions[i + 1] = Math.random() * 80 + 5;
      positions[i + 2] = Math.random() * 400 - 200;
      velocities[i / 3] = Math.random() * 2 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.25,
      transparent: true,
      opacity: 0.85,
    });

    const snowPoints = new THREE.Points(geometry, material);
    scene.add(snowPoints);
    snowSystemRef.current = snowPoints;
    (snowPoints as any).velocities = velocities;
  };

  // ============================================================
  // CAR MODEL (with new light meshes: turn signals, reverse)
  // ============================================================
  const buildCarModel = (scene: THREE.Scene) => {
    const carGroup = new THREE.Group();
    carGroup.castShadow = true;
    carGroup.receiveShadow = true;

    const bodyColor = 0xe61c1c;
    const metalMaterial = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.15, metalness: 0.75 });
    const carbonMaterial = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4, metalness: 0.3 });
    const glassMaterial = new THREE.MeshStandardMaterial({ color: 0x111115, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.75 });
    const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.85 });
    const alloyMaterial = new THREE.MeshStandardMaterial({ color: 0xb5b5b5, metalness: 0.9, roughness: 0.2 });

    // Chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 4.4), metalMaterial);
    chassis.position.y = 0.25;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    carGroup.add(chassis);

    // Cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 2.0), glassMaterial);
    cabin.position.set(0, 0.65, -0.2);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Rear wing
    const wingPostGeo = new THREE.BoxGeometry(0.08, 0.3, 0.08);
    const postL = new THREE.Mesh(wingPostGeo, carbonMaterial);
    postL.position.set(-0.7, 0.5, -2.0);
    const postR = postL.clone();
    postR.position.x = 0.7;
    carGroup.add(postL); carGroup.add(postR);

    const wingFlap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 0.4), carbonMaterial);
    wingFlap.position.set(0, 0.65, -2.0);
    wingFlap.castShadow = true;
    carGroup.add(wingFlap);

    // Headlight glasses (visual mesh)
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffee });
    const headlightL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.1), lightMat);
    headlightL.position.set(-0.7, 0.3, 2.15);
    const headlightR = headlightL.clone();
    headlightR.position.x = 0.7;
    carGroup.add(headlightL); carGroup.add(headlightR);
    headlightMeshesRef.current = [headlightL, headlightR];

    // Headlight spotlights
    const spotL = new THREE.SpotLight(0xfffaed, 0, 60, Math.PI / 5, 0.5, 1.0);
    spotL.position.set(-0.7, 0.3, 2.15);
    spotL.castShadow = true;
    spotL.shadow.mapSize.width = 512;
    spotL.shadow.mapSize.height = 512;
    const ltL = new THREE.Object3D();
    ltL.position.set(-0.7, 0.0, 20.0);
    carGroup.add(ltL);
    spotL.target = ltL;

    const spotR = spotL.clone();
    spotR.position.x = 0.7;
    const ltR = new THREE.Object3D();
    ltR.position.set(0.7, 0.0, 20.0);
    carGroup.add(ltR);
    spotR.target = ltR;

    carGroup.add(spotL); carGroup.add(spotR);
    headlightsRef.current = [spotL, spotR];

    // Brake lights
    const brakeGeo = new THREE.BoxGeometry(0.2, 0.08, 0.05);
    const brakeMatL = new THREE.MeshStandardMaterial({ color: 0x660000, roughness: 0.5 });
    const brakeMatR = new THREE.MeshStandardMaterial({ color: 0x660000, roughness: 0.5 });
    const brakeL = new THREE.Mesh(brakeGeo, brakeMatL);
    brakeL.position.set(-0.7, 0.35, -2.18);
    const brakeR = new THREE.Mesh(brakeGeo, brakeMatR);
    brakeR.position.set(0.7, 0.35, -2.18);
    carGroup.add(brakeL); carGroup.add(brakeR);
    brakeLightsRef.current = [brakeL, brakeR];

    // NEW: Reverse lights (white)
    const revGeo = new THREE.BoxGeometry(0.15, 0.06, 0.05);
    const revMatL = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, emissive: 0x000000 });
    const revMatR = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, emissive: 0x000000 });
    const revL = new THREE.Mesh(revGeo, revMatL);
    revL.position.set(-0.4, 0.35, -2.19);
    const revR = new THREE.Mesh(revGeo, revMatR);
    revR.position.set(0.4, 0.35, -2.19);
    carGroup.add(revL); carGroup.add(revR);
    reverseLightsRef.current = [revL, revR];

    // NEW: Turn signal indicator lights (front + rear, left + right)
    const sigGeo = new THREE.BoxGeometry(0.12, 0.08, 0.05);
    const sigMat = (col: number) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.4, emissive: 0x000000 });
    const sigFL = new THREE.Mesh(sigGeo, sigMat(0xff8800));
    sigFL.position.set(-0.85, 0.3, 2.15);
    const sigFR = new THREE.Mesh(sigGeo, sigMat(0xff8800));
    sigFR.position.set(0.85, 0.3, 2.15);
    const sigRL = new THREE.Mesh(sigGeo, sigMat(0xff8800));
    sigRL.position.set(-0.85, 0.35, -2.18);
    const sigRR = new THREE.Mesh(sigGeo, sigMat(0xff8800));
    sigRR.position.set(0.85, 0.35, -2.18);
    carGroup.add(sigFL); carGroup.add(sigFR); carGroup.add(sigRL); carGroup.add(sigRR);
    turnSignalFLRef.current = sigFL;
    turnSignalFRRef.current = sigFR;
    turnSignalRLRef.current = sigRL;
    turnSignalRRRef.current = sigRR;

    // Exhaust
    const exhaustGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8);
    exhaustGeo.rotateX(Math.PI / 2);
    const exhaustL = new THREE.Mesh(exhaustGeo, alloyMaterial);
    exhaustL.position.set(-0.5, 0.1, -2.15);
    const exhaustR = exhaustL.clone();
    exhaustR.position.x = 0.5;
    carGroup.add(exhaustL); carGroup.add(exhaustR);

    // Wheels
    const tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 16);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.34, 12);
    rimGeo.rotateZ(Math.PI / 2);

    const makeWheelGroup = () => {
      const wheelNode = new THREE.Group();
      const tire = new THREE.Mesh(tireGeo, wheelMaterial);
      const rim = new THREE.Mesh(rimGeo, alloyMaterial);
      const caliperGeo = new THREE.BoxGeometry(0.1, 0.18, 0.15);
      const caliper = new THREE.Mesh(caliperGeo, new THREE.MeshBasicMaterial({ color: 0xdd1111 }));
      caliper.position.set(0, 0.15, 0);
      wheelNode.add(tire); wheelNode.add(rim); wheelNode.add(caliper);
      wheelNode.castShadow = true;
      return wheelNode;
    };

    const wheelFL = makeWheelGroup();
    wheelFL.position.set(-0.95, 0.1, 1.4);
    carGroup.add(wheelFL);
    wheelFLRef.current = wheelFL;

    const wheelFR = makeWheelGroup();
    wheelFR.position.set(0.95, 0.1, 1.4);
    carGroup.add(wheelFR);
    wheelFRRef.current = wheelFR;

    const wheelRL = makeWheelGroup();
    wheelRL.position.set(-0.95, 0.1, -1.4);
    carGroup.add(wheelRL);
    wheelRLRef.current = wheelRL;

    const wheelRR = makeWheelGroup();
    wheelRR.position.set(0.95, 0.1, -1.4);
    carGroup.add(wheelRR);
    wheelRRRef.current = wheelRR;

    // Dashboard
    const dashboardGroup = new THREE.Group();
    dashboardGroup.position.set(0, 0.45, 0.3);

    const dashBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 0.4), carbonMaterial);
    dashboardGroup.add(dashBase);

    // Steering wheel
    const steerWheelGroup = new THREE.Group();
    steerWheelGroup.position.set(-0.35, 0.15, -0.15);
    steerWheelGroup.rotation.x = -Math.PI / 6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 24), carbonMaterial);
    steerWheelGroup.add(ring);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.03), alloyMaterial);
    steerWheelGroup.add(spoke);
    dashboardGroup.add(steerWheelGroup);
    steeringWheelMeshRef.current = steerWheelGroup;

    // Shifter
    const shifterGroup = new THREE.Group();
    shifterGroup.position.set(0.1, 0.05, -0.1);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.15, 8), alloyMaterial);
    shifterGroup.add(stick);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), carbonMaterial);
    knob.position.y = 0.08;
    shifterGroup.add(knob);
    dashboardGroup.add(shifterGroup);
    shifterMeshRef.current = shifterGroup;

    carGroup.add(dashboardGroup);

    scene.add(carGroup);
    carMeshRef.current = carGroup;
  };

  // ============================================================
  // ENVIRONMENT BUILDER (track + ground + buildings + trees + lamps + signs + fuel)
  // ============================================================
  const buildEnvironment = (scene: THREE.Scene) => {
    // ============================================================
    // TERRAIN — large plane with rolling hill elevation
    // ============================================================
    const terrainSize = 3500;
    const terrainSeg = 140; // higher = smoother hills
    const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSeg, terrainSeg);
    // Subtle rolling hills via layered sine noise
    const tPos = terrainGeo.attributes.position;
    for (let i = 0; i < tPos.count; i++) {
      const x = tPos.getX(i);
      const y = tPos.getY(i); // (plane local coords; we'll rotate)
      // Keep flat near roads (smooth on track corridor) — apply hills far out
      const hillMask = Math.min(1, Math.max(0, (distanceToRoad(x, -y) - 110) / 250));
      const h =
        Math.sin(x * 0.0035) * 6 +
        Math.cos(y * 0.0042) * 5 +
        Math.sin((x + y) * 0.0019) * 9 +
        Math.cos((x * 0.0008 - y * 0.0011)) * 4;
      tPos.setZ(i, h * hillMask);
    }
    terrainGeo.computeVertexNormals();
    terrainGeo.rotateX(-Math.PI / 2);

    const grassTex = makeGrassTexture(60, stats.weather === 'SNOWY');
    const terrainMat = new THREE.MeshStandardMaterial({
      map: grassTex,
      color: 0xffffff,
      roughness: stats.weather === 'RAINY' ? 0.85 : 0.95,
      metalness: 0,
    });
    const ground = new THREE.Mesh(terrainGeo, terrainMat);
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    scene.add(ground);

    // ============================================================
    // LAKES — flat reflective water planes
    // ============================================================
    const waterTex = makeWaterTexture(8);
    getLakes().forEach(lake => {
      const lakeGeo = new THREE.PlaneGeometry(lake.rx * 2, lake.rz * 2, 8, 8);
      const lakeMat = new THREE.MeshStandardMaterial({
        map: waterTex,
        color: 0x2d6b8c,
        roughness: 0.15,
        metalness: 0.4,
        transparent: true,
        opacity: 0.92,
      });
      const lakeMesh = new THREE.Mesh(lakeGeo, lakeMat);
      lakeMesh.rotation.x = -Math.PI / 2;
      lakeMesh.position.set(lake.position.x, 0.05, lake.position.z);
      scene.add(lakeMesh);
      lakeMeshesRef.current.push(lakeMesh);
    });

    // ============================================================
    // PARKS — dirt/grass clearings with benches (just texture discs)
    // ============================================================
    const parkDirtTex = makeDirtTexture(6);
    getParks().forEach(park => {
      const parkGeo = new THREE.CircleGeometry(park.radius, 32);
      const parkMat = new THREE.MeshStandardMaterial({
        color: 0x6b8a3a,
        roughness: 0.9,
        map: parkDirtTex,
      });
      const parkMesh = new THREE.Mesh(parkGeo, parkMat);
      parkMesh.rotation.x = -Math.PI / 2;
      parkMesh.position.set(park.position.x, 0.02, park.position.z);
      parkMesh.receiveShadow = true;
      scene.add(parkMesh);
    });

    // ============================================================
    // MOUNTAINS — distant backdrop peaks (snow-capped)
    // ============================================================
    generateMountains(MOUNTAIN_COUNT).forEach(m => {
      const mtnGroup = new THREE.Group();
      // Base mountain cone
      const baseGeo = new THREE.ConeGeometry(m.radius, m.height, 8, 1);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x4a5560,
        roughness: 0.95,
        flatShading: true,
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = m.height / 2;
      mtnGroup.add(baseMesh);
      // Snow cap (white cone at top)
      if (m.hasSnowCap) {
        const capGeo = new THREE.ConeGeometry(m.radius * 0.45, m.height * 0.35, 8, 1);
        const capMat = new THREE.MeshStandardMaterial({ color: 0xf5f7fa, roughness: 0.6 });
        const capMesh = new THREE.Mesh(capGeo, capMat);
        capMesh.position.y = m.height * 0.825;
        mtnGroup.add(capMesh);
      }
      mtnGroup.position.set(m.position.x, 0, m.position.z);
      scene.add(mtnGroup);
    });

    // ============================================================
    // CLOUDS — drifting white puff groups in sky
    // ============================================================
    const cloudData = generateClouds(CLOUD_COUNT);
    cloudData.forEach(cd => {
      const cloudGroup = new THREE.Group();
      const cloudMat = new THREE.MeshStandardMaterial({
        color: stats.weather === 'NIGHT' ? 0x444a55 : 0xfdfdfd,
        roughness: 1,
        flatShading: true,
        transparent: true,
        opacity: 0.85,
      });
      // 5 overlapping spheres for puffy shape
      for (let i = 0; i < 5; i++) {
        const s = new THREE.Mesh(
          new THREE.SphereGeometry(0.55 + Math.random() * 0.3, 8, 6),
          cloudMat
        );
        s.position.set(
          (Math.random() - 0.5) * 1.5,
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 1.5
        );
        cloudGroup.add(s);
      }
      cloudGroup.position.set(cd.position.x, cd.position.y, cd.position.z);
      cloudGroup.scale.setScalar(cd.scale);
      (cloudGroup as any).userData = cd;
      scene.add(cloudGroup);
      cloudMeshesRef.current.push(cloudGroup);
    });

    // ============================================================
    // ROAD — flat asphalt strip along the spline
    // ============================================================
    splineCurveRef.current = trackCurve;

    const asphaltTex = makeAsphaltTexture(30, false);
    const asphaltMaterial = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      color: 0xffffff,
      roughness: stats.weather === 'RAINY' ? 0.25 : 0.85,
      metalness: stats.weather === 'RAINY' ? 0.35 : 0.05,
    });
    const roadMesh = new THREE.Mesh(roadStrip([-ROAD_HALF_WIDTH, 0.05], [ROAD_HALF_WIDTH, 0.05]), asphaltMaterial);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Lane lines: thin emissive strip down the middle of the road (spline-following)
    const laneLineMat = new THREE.MeshStandardMaterial({
      color: 0xfff8c8,
      emissive: 0xfff8c8,
      emissiveIntensity: 0.15,
      roughness: 0.6,
    });
    const laneLineMesh = new THREE.Mesh(roadStrip([-0.25, 0.09], [0.25, 0.09]), laneLineMat);
    scene.add(laneLineMesh);

    // Curbs
    const curbMaterial = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.5, side: THREE.DoubleSide });
    [-1, 1].forEach((side) => {
      const curb = new THREE.Mesh(roadStrip([side * ROAD_HALF_WIDTH, 0.05], [side * (ROAD_HALF_WIDTH + 0.6), 0.2]), curbMaterial);
      curb.receiveShadow = true;
      scene.add(curb);
    });

    // Checkpoints
    obstacleMeshesRef.current = [];
    checkpointMeshesRef.current = [];
    const archRingGeo = new THREE.TorusGeometry(12, 0.4, 8, 32);
    archRingGeo.rotateY(Math.PI / 2);
    currentCheckpoints.current.forEach((cp, idx) => {
      const archGroup = new THREE.Group();
      archGroup.position.copy(cp.position);
      archGroup.rotation.y = cp.rotationY;
      const glowMat = new THREE.MeshBasicMaterial({
        color: idx === stats.checkpointIdx ? 0x00ff88 : 0xff3344,
        transparent: true, opacity: 0.5, wireframe: true,
      });
      const gateFrame = new THREE.Mesh(archRingGeo, glowMat);
      gateFrame.position.y = 8;
      archGroup.add(gateFrame);
      const banner = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.5, 8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
      banner.position.y = 12.5;
      archGroup.add(banner);
      scene.add(archGroup);
      (gateFrame as any).cpIndex = idx;
      checkpointMeshesRef.current.push(gateFrame);
    });

    // Obstacles
    obstacleList.current.forEach((obs) => {
      let mesh: THREE.Mesh;
      if (obs.type === 'cone') {
        const geo = new THREE.ConeGeometry(obs.radius, obs.height, 16);
        geo.translate(0, obs.height / 2, 0);
        mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.4 }));
      } else if (obs.type === 'barrier') {
        const geo = new THREE.BoxGeometry(obs.radius * 2, obs.height, 0.6);
        geo.translate(0, obs.height / 2, 0);
        mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.6 }));
      } else if (obs.type === 'container') {
        const geo = new THREE.BoxGeometry(obs.radius * 2, obs.height, 2.4);
        geo.translate(0, obs.height / 2, 0);
        mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.6, metalness: 0.4 }));
      } else {
        const geo = new THREE.CylinderGeometry(obs.radius, obs.radius, obs.height, 16);
        geo.translate(0, obs.height / 2, 0);
        mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: obs.color, metalness: 0.6, roughness: 0.3 }));
      }
      mesh.position.copy(obs.position);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      (mesh as any).obstacleId = obs.id;
      scene.add(mesh);
      obstacleMeshesRef.current.push(mesh);
    });

    // ============================================================
    // BUILDINGS — procedural facade textures (windows, lit at night)
    // ============================================================
    const buildingColorNames = ['#8a8d91', '#a9a9b3', '#6c707a', '#b0a995', '#7a8a9c', '#c8b89a', '#556b7a', '#9a8470', '#6b7d8c'];
    generateBuildings().forEach((b, idx) => {
      const colorHex = buildingColorNames[idx % buildingColorNames.length];
      const floors = Math.max(1, Math.floor(b.height / 3));
      const windowsPerFloor = Math.max(2, Math.floor(b.width / 2.5));
      // Use procedural facade texture for tower/office/shop only (houses stay plain)
      let bMat: THREE.Material;
      if (b.hasWindows) {
        const facadeTex = makeBuildingTexture(colorHex, floors, windowsPerFloor, stats.weather === 'NIGHT' || stats.timeOfDay === 'NIGHT' || stats.timeOfDay === 'DUSK');
        bMat = new THREE.MeshStandardMaterial({
          map: facadeTex,
          roughness: 0.7,
          metalness: 0.15,
        });
      } else {
        bMat = new THREE.MeshStandardMaterial({
          color: b.color,
          roughness: 0.8,
          metalness: 0.05,
        });
      }
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.width, b.height, b.depth), bMat);
      mesh.position.set(b.position.x, b.height / 2, b.position.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);

      // Rooftop detail: small box (AC unit) on top
      if (b.type === 'office' || b.type === 'tower') {
        const roofMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.8 });
        const ac = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.3, 0.6, b.depth * 0.3), roofMat);
        ac.position.set(b.position.x + (Math.random() - 0.5) * b.width * 0.4, b.height + 0.3, b.position.z + (Math.random() - 0.5) * b.depth * 0.4);
        ac.castShadow = true;
        scene.add(ac);
      }
    });

    generateTrees().forEach(t => {
      const treeGroup = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 });
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 2, 8), trunkMat);
      trunk.position.y = 1;
      treeGroup.add(trunk);

      let leavesMat;
      let leaves;
      if (t.type === 'pine') {
        leavesMat = new THREE.MeshStandardMaterial({ color: 0x1a5d1a, roughness: 0.8 });
        leaves = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4, 8), leavesMat);
        leaves.position.y = 4;
      } else if (t.type === 'palm') {
        leavesMat = new THREE.MeshStandardMaterial({ color: 0x2a7a2a, roughness: 0.8 });
        leaves = new THREE.Mesh(new THREE.SphereGeometry(1.8, 8, 6), leavesMat);
        leaves.position.y = 4;
        leaves.scale.y = 0.5;
      } else {
        leavesMat = new THREE.MeshStandardMaterial({ color: 0x3a8a3a, roughness: 0.8 });
        leaves = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), leavesMat);
        leaves.position.y = 4;
      }
      treeGroup.add(leaves);
      treeGroup.position.set(t.position.x, 0, t.position.z);
      treeGroup.scale.setScalar(t.scale);
      treeGroup.castShadow = true;
      scene.add(treeGroup);
    });

    // Street lamps (with point lights that activate at night)
    generateStreetLamps().forEach(l => {
      const lampGroup = new THREE.Group();
      const poleMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.7, roughness: 0.3 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 6, 8), poleMat);
      pole.position.y = 3;
      lampGroup.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.2), poleMat);
      arm.position.set(0, 6, 0.6);
      lampGroup.add(arm);

      const lampHead = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.15, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xfff8b0, emissive: 0xfff8b0, emissiveIntensity: 0.6 })
      );
      lampHead.position.set(0, 5.95, 1.2);
      lampGroup.add(lampHead);

      lampGroup.position.set(l.position.x, 0, l.position.z);
      lampGroup.rotation.y = l.rotationY;
      scene.add(lampGroup);

      // Point light — kept dim by default, brightened at night
      const pl = new THREE.PointLight(0xfff8b0, 0, 18, 2);
      pl.position.set(0, 6, 1.2);
      lampGroup.add(pl);
      streetLampMeshesRef.current.push(pl);
    });

    // Road signs (simple plane + pole)
    generateRoadSigns().forEach(s => {
      const signGroup = new THREE.Group();
      const poleMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.6 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 6), poleMat);
      pole.position.y = 1.25;
      signGroup.add(pole);

      let signColor = 0xffffff;
      let signText = '';
      let textColor = '#000000';
      if (s.type === 'speedLimit30') { signColor = 0xffffff; signText = '30'; }
      else if (s.type === 'speedLimit50') { signColor = 0xffffff; signText = '50'; }
      else if (s.type === 'speedLimit80') { signColor = 0xffffff; signText = '80'; }
      else if (s.type === 'speedLimit100') { signColor = 0xffffff; signText = '100'; }
      else if (s.type === 'stop') { signColor = 0xcc0000; signText = 'STOP'; textColor = '#ffffff'; }
      else if (s.type === 'yield') { signColor = 0xffcc00; signText = 'YIELD'; }
      else if (s.type === 'noEntry') { signColor = 0xcc0000; signText = 'NO ENTRY'; textColor = '#ffffff'; }
      else if (s.type === 'curveAhead') { signColor = 0xffcc00; signText = 'CURVE'; }

      const signMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.8, 0.8),
        new THREE.MeshStandardMaterial({ color: signColor, roughness: 0.4, side: THREE.DoubleSide })
      );
      signMesh.position.y = 2.7;
      signGroup.add(signMesh);

      // Use canvas texture for text
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#' + signColor.toString(16).padStart(6, '0');
        ctx.fillRect(0, 0, 128, 128);
        // Red ring for speed limit
        if (s.type.startsWith('speedLimit')) {
          ctx.strokeStyle = '#cc0000';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(64, 64, 56, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = textColor;
        ctx.font = `bold ${signText.length > 3 ? 36 : 56}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(signText, 64, 64);
      }
      const tex = new THREE.CanvasTexture(canvas);
      signMesh.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, side: THREE.DoubleSide });

      signGroup.position.set(s.position.x, 0, s.position.z);
      signGroup.rotation.y = s.rotationY;
      scene.add(signGroup);
    });

    // Fuel stations
    FUEL_STATIONS.forEach(fs => {
      const stationGroup = new THREE.Group();
      // Canopy
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(10, 0.3, 6),
        new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.5 })
      );
      canopy.position.y = 4;
      stationGroup.add(canopy);

      // Pillars
      [-4.5, 4.5].forEach(px => {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.3, 4, 0.3),
          new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.6 })
        );
        pillar.position.set(px, 2, 0);
        stationGroup.add(pillar);
      });

      // Pumps
      [-1, 1].forEach(pz => {
        const pump = new THREE.Mesh(
          new THREE.BoxGeometry(0.8, 1.6, 0.5),
          new THREE.MeshStandardMaterial({ color: 0xcc2222, roughness: 0.5 })
        );
        pump.position.set(0, 0.8, pz);
        stationGroup.add(pump);
        const pumpTop = new THREE.Mesh(
          new THREE.BoxGeometry(0.9, 0.3, 0.6),
          new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4, emissive: 0x111111 })
        );
        pumpTop.position.set(0, 1.75, pz);
        stationGroup.add(pumpTop);
      });

      stationGroup.position.set(fs.position.x, 0, fs.position.z);
      stationGroup.rotation.y = fs.rotationY;
      stationGroup.castShadow = true;
      scene.add(stationGroup);
    });
  };

  // ============================================================
  // NPC CAR MESH BUILDER
  // ============================================================
  const buildNPCMesh = (npc: NPCCar): THREE.Group => {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: npc.color, roughness: 0.3, metalness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x111115, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.7 });

    let bodyW = 1.8, bodyH = 0.6, bodyL = 4.2, cabinH = 0.5, cabinL = 1.8;
    if (npc.bodyType === 'suv') { bodyH = 0.8; cabinH = 0.8; bodyL = 4.4; }
    if (npc.bodyType === 'hatch') { bodyL = 3.6; cabinL = 1.4; }
    if (npc.bodyType === 'truck') { bodyH = 0.9; cabinH = 1.0; bodyL = 5.5; bodyW = 2.0; }

    const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyL), bodyMat);
    body.position.y = 0.5;
    body.castShadow = true;
    group.add(body);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.85, cabinH, cabinL), glassMat);
    cabin.position.set(0, 0.5 + bodyH / 2 + cabinH / 2 - 0.1, -0.2);
    cabin.castShadow = true;
    group.add(cabin);

    // Headlights (small white)
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffcc });
    [-bodyW / 2 + 0.2, bodyW / 2 - 0.2].forEach(lx => {
      const lh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.05), lightMat);
      lh.position.set(lx, 0.4, bodyL / 2);
      group.add(lh);
    });
    // Taillights (small red)
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    [-bodyW / 2 + 0.2, bodyW / 2 - 0.2].forEach(lx => {
      const lt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.05), tailMat);
      lt.position.set(lx, 0.4, -bodyL / 2);
      group.add(lt);
    });

    // Wheels
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const tireGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 12);
    tireGeo.rotateZ(Math.PI / 2);
    [[-bodyW / 2 + 0.1, bodyL / 2 - 0.8], [bodyW / 2 - 0.1, bodyL / 2 - 0.8],
     [-bodyW / 2 + 0.1, -bodyL / 2 + 0.8], [bodyW / 2 - 0.1, -bodyL / 2 + 0.8]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(tireGeo, wheelMat);
      wheel.position.set(wx, 0.35, wz);
      group.add(wheel);
    });

    group.position.set(npc.position.x, npc.position.y, npc.position.z);
    return group;
  };

  // ============================================================
  // PEDESTRIAN MESH BUILDER
  // ============================================================
  const buildPedestrianMesh = (ped: Pedestrian): THREE.Group => {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: ped.color, roughness: 0.6 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffcc99, roughness: 0.6 });

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.25), bodyMat);
    torso.position.y = 1.1;
    group.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), skinMat);
    head.position.y = 1.65;
    group.add(head);

    // Legs (animated walkPhase)
    const legMat = new THREE.MeshStandardMaterial({ color: 0x333366, roughness: 0.7 });
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.15), legMat);
    legL.position.set(-0.1, 0.45, 0);
    legL.name = 'legL';
    group.add(legL);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.15), legMat);
    legR.position.set(0.1, 0.45, 0);
    legR.name = 'legR';
    group.add(legR);

    // Arms
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.1), bodyMat);
    armL.position.set(-0.28, 1.15, 0);
    armL.name = 'armL';
    group.add(armL);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.1), bodyMat);
    armR.position.set(0.28, 1.15, 0);
    armR.name = 'armR';
    group.add(armR);

    group.position.set(ped.position.x, ped.position.y, ped.position.z);
    return group;
  };

  // ============================================================
  // BIRD MESH BUILDER (simple V-shape)
  // ============================================================
  const buildBirdMesh = (): THREE.Group => {
    const group = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x222222 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 6), mat);
    group.add(body);
    const wingGeo = new THREE.BoxGeometry(1.5, 0.05, 0.3);
    const wingL = new THREE.Mesh(wingGeo, mat);
    wingL.position.x = -0.8;
    wingL.name = 'wingL';
    group.add(wingL);
    const wingR = new THREE.Mesh(wingGeo, mat);
    wingR.position.x = 0.8;
    wingR.name = 'wingR';
    group.add(wingR);
    return group;
  };

  // ============================================================
  // TRAFFIC LIGHT MESH BUILDER
  // ============================================================
  const buildTrafficLightMesh = (tl: TrafficLightState): THREE.Group => {
    const group = new THREE.Group();
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.7 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 5, 8), poleMat);
    pole.position.y = 2.5;
    group.add(pole);

    // Housing
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 1.4, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.6 })
    );
    housing.position.y = 5.5;
    group.add(housing);

    // Three lights
    const makeLightMesh = (color: number, yOff: number) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x110000, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.set(0, 5.5 + yOff, 0.21);
      group.add(mesh);
      return mesh;
    };
    const red = makeLightMesh(0xff0000, 0.45);
    const yellow = makeLightMesh(0xffff00, 0);
    const green = makeLightMesh(0x00ff00, -0.45);
    (group as any).redLight = red;
    (group as any).yellowLight = yellow;
    (group as any).greenLight = green;
    (group as any).trafficLightIdx = -1;

    group.position.set(tl.position.x, 0, tl.position.z);
    return group;
  };

  // ============================================================
  // PHYSICS SIMULATION
  // ============================================================
  const updatePhysics = () => {
    const dt = Math.min(0.03, clockRef.current.getDelta());
    if (dt === 0) return;

    const currentState = carStateRef.current;

    const isW = keysPressed.current['w'] || keysPressed.current['ArrowUp'];
    const isS = keysPressed.current['s'] || keysPressed.current['ArrowDown'];
    const isA = keysPressed.current['a'] || keysPressed.current['ArrowLeft'];
    const isD = keysPressed.current['d'] || keysPressed.current['ArrowRight'];
    const isSpace = keysPressed.current[' '] || keysPressed.current['Spacebar'];
    const isClutchKey = keysPressed.current['Shift'] || keysPressed.current['shift'];

    const weatherMod = getWeatherModifier(statsRef.current.weather);

    const currentHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
    const rightHeadingVec = new THREE.Vector3(-Math.cos(carHeading.current), 0, Math.sin(carHeading.current));
    const forwardVelocity = carVel.current.dot(currentHeadingVec);
    const lateralVelocity = carVel.current.dot(rightHeadingVec);
    const absoluteSpeedKmh = Math.abs(forwardVelocity) * 3.6;

    // ============================================================
    // ANALOG INPUTS
    // ============================================================
    const isManualMode = statsRef.current.clutchInputActive;
    const isHandbrake = isSpace;

    // Handbrake engaged ref — set when handbrake first pressed at standstill
    if (isHandbrake && absoluteSpeedKmh < 1) handbrakeEngagedRef.current = true;
    if (Math.abs(forwardVelocity) > 0.5) handbrakeEngagedRef.current = false;

    // Door open → blocks driving
    const doorBlocksDriving = !doorClosedRef.current;
    // ============================================================
    // ANALOG THROTTLE — ramped like a real pedal
    // ============================================================
    // W held → target 1.0, released → target 0.0
    // The ramp speed (INPUT_RAMP.THROTTLE_UP = 1.6/s) means it takes
    // ~0.63 seconds to go from 0 → 1, matching a real foot pressing
    // the pedal gradually. Tapping W briefly gives partial throttle.
    const throttleTarget = (isW && !doorBlocksDriving) ? 1.0 : 0.0;
    if (throttleTarget > throttleInputRef.current) {
      throttleInputRef.current = Math.min(throttleTarget, throttleInputRef.current + INPUT_RAMP.THROTTLE_UP * dt);
    } else {
      throttleInputRef.current = Math.max(throttleTarget, throttleInputRef.current - INPUT_RAMP.THROTTLE_DOWN * dt);
    }
    if (currentState.damage > 80) throttleInputRef.current *= 0.5;
    // Apply non-linear curve (sqrt) — gives finer control at low throttle
    // positions. Pressing W halfway now gives ~70% throttle instead of
    // 50%, making low-speed maneuvering smoother. Full press still = 100%.
    const rawThrottle = throttleInputRef.current;
    const throttle = Math.sign(rawThrottle) * Math.sqrt(Math.abs(rawThrottle));

    const brakeTarget = isS ? 1.0 : 0.0;
    if (brakeTarget > brakeInputRef.current) {
      brakeInputRef.current = Math.min(brakeTarget, brakeInputRef.current + INPUT_RAMP.BRAKE_UP * dt);
    } else {
      brakeInputRef.current = Math.max(brakeTarget, brakeInputRef.current - INPUT_RAMP.BRAKE_DOWN * dt);
    }
    // Same non-linear curve as throttle for consistent pedal feel
    const brakes = Math.sign(brakeInputRef.current) * Math.sqrt(Math.abs(brakeInputRef.current));

    // Clutch
    if (isManualMode) {
      const clutchTarget = isClutchKey ? 1.0 : 0.0;
      if (clutchTarget > clutchInputRef.current) {
        clutchInputRef.current = Math.min(clutchTarget, clutchInputRef.current + INPUT_RAMP.CLUTCH_DOWN * dt);
      } else {
        clutchInputRef.current = Math.max(clutchTarget, clutchInputRef.current - INPUT_RAMP.CLUTCH_UP * dt);
      }
    } else {
      // Automated clutch: open while rolling to a stop or waiting, closed as soon as there is throttle.
      const open = absoluteSpeedKmh < 9 && throttle < 0.05;
      const rate = open ? INPUT_RAMP.CLUTCH_DOWN : INPUT_RAMP.CLUTCH_UP;
      autoClutchRef.current = THREE.MathUtils.clamp(autoClutchRef.current + (open ? rate : -rate) * dt, 0, 1);
      clutchInputRef.current = autoClutchRef.current;
    }

    const clutchPedal = clutchInputRef.current;
    const clutchEngagement = getClutchEngagement(clutchPedal);

    // ============================================================
    // ENGINE STATE
    // ============================================================
    let isStalled = isStalledRef.current;
    let isEngineOn = isEngineOnRef.current;
    let isCranking = isCrankingRef.current;
    let currentRpm = carRpmRef.current;
    const currentGear = carGearRef.current;
    let isBogging = false;

    if (grindingTimerRef.current > 0) {
      grindingTimerRef.current -= dt;
      if (grindingTimerRef.current <= 0) {
        grindingTimerRef.current = 0;
        isGrindingRef.current = false;
        carAudio.updateGrind(0);
        setCarState(prev => ({ ...prev, isGrinding: false }));
      }
    }

    // Out-of-fuel check — engine dies if no fuel
    if (isEngineOn && fuelRef.current <= 0) {
      isEngineOn = false;
      isStalled = true;
      currentRpm = 0;
      carAudio.playStall();
    }

    if (isEngineOn) {
      const lockedRpm = currentGear === 0 ? IDLE_RPM : wheelSpeedToEngineRpm(forwardVelocity, currentGear);

      if (currentGear === 0 || clutchEngagement < 0.05) {
        const torqueMultiplier = getTorqueMultiplier(currentRpm);
        const engineTorque = throttle * PHYSICS.ENGINE_TORQUE * torqueMultiplier;
        const internalFriction = 15;
        const netTorque = engineTorque - internalFriction;
        const rpmAccel = (netTorque / FLYWHEEL_INERTIA) * (60 / (2 * Math.PI));
        currentRpm += rpmAccel * dt;

        if (currentRpm >= REDLINE_RPM) {
          currentRpm = REDLINE_RPM - 200;
          carAudio.playCrash(0.08);
        }

        if (throttle < 0.05 && currentRpm > IDLE_RPM) {
          const idleReturn = (currentRpm - IDLE_RPM) * 2.5;
          currentRpm = Math.max(IDLE_RPM, currentRpm - idleReturn * dt);
        }
        if (currentRpm < IDLE_RPM) {
          currentRpm = IDLE_RPM + (IDLE_RPM - currentRpm) * 0.5;
          currentRpm = Math.min(IDLE_RPM + 100, Math.max(IDLE_RPM, currentRpm));
        }
      } else {
        const torqueMultiplier = getTorqueMultiplier(currentRpm);
        const engineTorque = throttle * PHYSICS.ENGINE_TORQUE * torqueMultiplier;
        const engineBraking = (1 - throttle) * ENGINE_BRAKING_TORQUE;

        let effectiveEngineTorque = engineTorque;
        if (currentRpm >= REDLINE_RPM - 100) effectiveEngineTorque = 0;

        const netEngineTorque = effectiveEngineTorque - engineBraking;

        if (clutchEngagement >= 0.95) {
          // When creeping (low speed) hold RPM near idle *plus* whatever
          // the throttle is asking for, so the engine doesn't get dragged
          // straight down to "0 rpm" (matching a stationary wheel) the
          // instant the clutch fully bites. Previously this floor only
          // applied when throttle was under 15%, so pressing W while
          // releasing the clutch still collapsed the RPM to ~0 and
          // stalled the engine before it ever got a chance to pull the
          // car forward. Now the floor scales with throttle input.
          let targetRpm = Math.max(0, lockedRpm);
          if (absoluteSpeedKmh < 15) {
            const throttleFloor = IDLE_RPM * 0.9 + throttle * 2200;
            targetRpm = Math.max(targetRpm, throttleFloor);
          }
          const lockRate = 1 / FLYWHEEL_INERTIA * 0.05;
          currentRpm = THREE.MathUtils.lerp(currentRpm, targetRpm, Math.min(1, lockRate * 60 * dt));

          if (currentRpm < BOG_RPM && throttle > 0.3 && Math.abs(forwardVelocity) > 0.5) {
            isBogging = true;
            currentRpm -= 800 * dt * throttle;
          }
        } else {
          const rpmAccel = (netEngineTorque / FLYWHEEL_INERTIA) * (60 / (2 * Math.PI));
          currentRpm += rpmAccel * dt;
          const pullRate = clutchEngagement * 8.0;
          currentRpm = THREE.MathUtils.lerp(currentRpm, lockedRpm, Math.min(1, pullRate * dt));
          if (currentRpm < IDLE_RPM && throttle < 0.1) {
            currentRpm = THREE.MathUtils.lerp(currentRpm, IDLE_RPM, Math.min(1, 4 * dt));
          }
        }

        if (currentRpm >= REDLINE_RPM) {
          currentRpm = REDLINE_RPM - 150;
          carAudio.playCrash(0.1);
        }

        // STALL CHECK 1: Lugging (RPM way too low under load, and driver
        // isn't actively giving it throttle to recover)
        if (clutchEngagement > 0.5 && currentRpm < STALL_RPM && throttle < 0.2 && Math.abs(forwardVelocity) < 0.2) {
          isEngineOn = false;
          isStalled = true;
          currentRpm = 0;
          carAudio.playStall();
          carVel.current.multiplyScalar(0.4);
        }

        // STALL CHECK 2: Clutch dumped at standstill WITHOUT any throttle (real stall)
        // Only fires when: nearly stationary + clutch fully engaged + zero throttle + near-idle RPM
        // This is the "didn't give throttle while releasing clutch" stall — but more forgiving
        if (isEngineOn && absoluteSpeedKmh < 1.5 && clutchEngagement > 0.85 && throttle < 0.03 && currentRpm < 1000) {
          isEngineOn = false;
          isStalled = true;
          currentRpm = 0;
          carAudio.playStall();
          carAudio.playClutchDump();
          const dir = currentGear === -1 ? -1 : 1;
          const forwardVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
          carVel.current.addScaledVector(forwardVec, dir * 0.4);
          carVel.current.multiplyScalar(0.5);
        }

        // STALL CHECK 3: Brake to stop in gear without clutch (still harsh)
        if (isEngineOn && absoluteSpeedKmh < 1.0 && clutchEngagement > 0.8 && brakes > 0.5 && currentRpm < 900) {
          isEngineOn = false;
          isStalled = true;
          currentRpm = 0;
          carAudio.playStall();
          carVel.current.multiplyScalar(0.3);
        }
      }
    } else if (isCranking) {
      currentRpm = CRANK_RPM;
    } else {
      currentRpm = 0;
    }

    currentRpm = Math.max(0, Math.min(MAX_RPM, currentRpm));
    isBoggingRef.current = isBogging;

    // ============================================================
    // NEW: FUEL CONSUMPTION
    // ============================================================
    if (isEngineOn) {
      const fuelConsumed = (FUEL_CONSUMPTION_RATE + throttle * FUEL_CONSUMPTION_THROTTLE + currentRpm * FUEL_CONSUMPTION_RPM_FACTOR) * dt;
      fuelRef.current = Math.max(0, fuelRef.current - fuelConsumed * 1.4); // 1.4x scaling for visible depletion
    }

    // Refuel at station
    const nearestFuel = getNearestFuelStation(carPos.current.x, carPos.current.z);
    if (nearestFuel && nearestFuel.distance < FUEL_REFUEL_RADIUS && absoluteSpeedKmh < 2) {
      const refuelAmount = FUEL_REFUEL_RATE * dt;
      if (fuelRef.current < 100) {
        fuelRef.current = Math.min(100, fuelRef.current + refuelAmount);
        // Trigger refuel sound occasionally
        if (Math.random() < 0.05) carAudio.playRefuel();
      }
    }

    const isLowFuel = fuelRef.current < FUEL_LOW_THRESHOLD;

    // ============================================================
    // NEW: ENGINE TEMPERATURE
    // ============================================================
    const tempDelta = getEngineTempDelta(engineTempRef.current, currentRpm, throttle, absoluteSpeedKmh, isEngineOn, dt);
    engineTempRef.current += tempDelta;
    if (engineTempRef.current < ENGINE_TEMP_AMBIENT) engineTempRef.current = ENGINE_TEMP_AMBIENT;
    const isOverheating = engineTempRef.current > ENGINE_TEMP_OVERHEAT;

    // Overheating damages engine
    if (isOverheating && isEngineOn) {
      const damageRate = (engineTempRef.current > ENGINE_TEMP_CRITICAL ? 4 : 1.5) * dt;
      setCarState(prev => ({ ...prev, damage: Math.min(100, prev.damage + damageRate) }));
      // Trigger warning beep
      warningBeepTimerRef.current -= dt;
      if (warningBeepTimerRef.current <= 0) {
        warningBeepTimerRef.current = 1.2;
        carAudio.playWarningBeep();
      }
    }

    // ============================================================
    // NEW: DAY/NIGHT CYCLE
    // ============================================================
    dayTimeRef.current += dt / DAY_DURATION_SEC;
    if (dayTimeRef.current >= 1) dayTimeRef.current -= 1;
    // Map timeOfDay selection to starting offset (set once on init via stats.timeOfDay)
    // For now we use a continuous cycle from 0..1
    const sunAngle = dayTimeRef.current * Math.PI * 2;
    const sunHeight = Math.sin(sunAngle);
    if (sunRef.current) {
      sunRef.current.position.set(Math.cos(sunAngle) * 300, sunHeight * 250, -200);
      sunRef.current.visible = sunHeight > -0.1;
    }
    if (moonRef.current) {
      moonRef.current.position.set(Math.cos(sunAngle + Math.PI) * 300, -sunHeight * 250, -200);
      moonRef.current.visible = -sunHeight > -0.1;
    }

    // Auto-adjust ambient light based on sun height
    const isNightTime = sunHeight < -0.05;
    if (ambientLightRef.current) {
      // Keep minimum 0.4 at night so buildings/cars aren't pitch black
      const target = isNightTime ? 0.4 : Math.max(0.55, weatherMod.ambientLight);
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(ambientLightRef.current.intensity, target, dt * 0.5);
    }
    if (sunLightRef.current) {
      // Keep minimum 0.15 moonlight at night
      const target = isNightTime ? 0.15 : Math.max(0.85, weatherMod.sunIntensity);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(sunLightRef.current.intensity, target, dt * 0.5);
    }
    if (hemiLightRef.current) {
      const target = isNightTime ? 0.45 : 0.85;
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(hemiLightRef.current.intensity, target, dt * 0.5);
    }
    if (fillLightRef.current) {
      const target = isNightTime ? 0.2 : 0.35;
      fillLightRef.current.intensity = THREE.MathUtils.lerp(fillLightRef.current.intensity, target, dt * 0.5);
    }

    // Street lamps at night
    streetLampMeshesRef.current.forEach(pl => {
      pl.intensity = isNightTime ? 1.5 : 0;
    });

    // ============================================================
    // CLOUD DRIFT — slow movement across the sky
    // ============================================================
    cloudMeshesRef.current.forEach(cloud => {
      const cd = cloud.userData;
      if (cd && cd.velocity) {
        cloud.position.x += cd.velocity.x * dt;
        cloud.position.z += cd.velocity.z * dt;
        // Wrap around if cloud drifts too far
        if (cloud.position.x > 1300) cloud.position.x = -1300;
        if (cloud.position.x < -1300) cloud.position.x = 1300;
      }
    });

    // ============================================================
    // LAKE RIPPLE — subtle scale pulse on water meshes
    // ============================================================
    lakeMeshesRef.current.forEach(lm => {
      const m = lm.material as THREE.MeshStandardMaterial;
      if (m.map) {
        m.map.offset.x += dt * 0.008;
        m.map.offset.y += dt * 0.005;
      }
    });

    // ============================================================
    // NEW: TRAFFIC LIGHTS UPDATE
    // ============================================================
    trafficLightsRef.current.forEach(tl => {
      tl.timer -= dt;
      if (tl.timer <= 0) {
        if (tl.state === 'GREEN') { tl.state = 'YELLOW'; tl.timer = TRAFFIC_LIGHT_YELLOW_TIME; }
        else if (tl.state === 'YELLOW') { tl.state = 'RED'; tl.timer = TRAFFIC_LIGHT_RED_TIME; }
        else { tl.state = 'GREEN'; tl.timer = TRAFFIC_LIGHT_GREEN_TIME; }
      }
    });

    // Red-light violation detection
    const nearestTL = getNearestTrafficLight(carPos.current.x, carPos.current.z);
    if (nearestTL) {
      const tl = trafficLightsRef.current[nearestTL.index];
      const distToLight = Math.hypot(carPos.current.x - tl.position.x, carPos.current.z - tl.position.z);
      if (distToLight < TRAFFIC_LIGHT_DETECTION_RADIUS && distToLight > 4) {
        if (tl.state === 'RED' && Math.abs(forwardVelocity) > 1.5) {
          redLightViolationTimerRef.current -= dt;
          if (redLightViolationTimerRef.current <= 0) {
            redLightViolationTimerRef.current = 5;
            carAudio.playRedLightAlarm();
            setStats(prev => ({ ...prev, redLightsRun: prev.redLightsRun + 1 }));
          }
        }
      }
    }

    // ============================================================
    // NEW: NPC AI UPDATES
    // ============================================================
    if (statsRef.current.npcTrafficEnabled) {
      npcCarsRef.current.forEach((npc, idx) => {
        // Find car ahead (same direction)
        let carAhead: { position: any } | null = null;
        let nearestTLForNPC: { state: string; position: any } | null = null;
        // Closest traffic light
        let minTLDist = Infinity;
        trafficLightsRef.current.forEach(tl => {
          const d = Math.hypot(npc.position.x - tl.position.x, npc.position.z - tl.position.z);
          if (d < minTLDist && d < TRAFFIC_LIGHT_DETECTION_RADIUS) {
            minTLDist = d;
            nearestTLForNPC = { state: tl.state, position: tl.position };
          }
        });
        // Closest other NPC ahead
        let minGap = Infinity;
        npcCarsRef.current.forEach((other, j) => {
          if (j === idx || other.direction !== npc.direction) return;
          const d = Math.hypot(npc.position.x - other.position.x, npc.position.z - other.position.z);
          if (d < minGap && d < 30) {
            minGap = d;
            carAhead = { position: other.position };
          }
        });
        updateNPCCar(npc, carAhead, nearestTLForNPC, splineCurveRef.current, dt);
      });
    }

    // ============================================================
    // NEW: PEDESTRIAN UPDATES (random walk, avoid going on road)
    // ============================================================
    if (statsRef.current.pedestriansEnabled) {
      pedestriansRef.current.forEach(ped => {
        if (!ped.isAlive) return;
        // Random walk
        ped.heading += (Math.random() - 0.5) * 0.1;
        ped.position.x += Math.sin(ped.heading) * ped.speed * dt;
        ped.position.z += Math.cos(ped.heading) * ped.speed * dt;
        ped.walkPhase += dt * 6;

        // Bounds — keep them near spawn area (rough)
        if (Math.abs(ped.position.x) > 1500) ped.heading += Math.PI;
        if (Math.abs(ped.position.z) > 600) ped.heading += Math.PI;

        // Pedestrian hit detection
        const distToCar = Math.hypot(ped.position.x - carPos.current.x, ped.position.z - carPos.current.z);
        if (distToCar < 1.5 && absoluteSpeedKmh > 5) {
          ped.isAlive = false;
          carAudio.playPedestrianHit();
          setStats(prev => ({ ...prev, pedestriansHit: prev.pedestriansHit + 1 }));
          setCarState(prev => ({ ...prev, damage: Math.min(100, prev.damage + 8) }));
          // Respawn after a delay
          setTimeout(() => {
            ped.isAlive = true;
            const sp = { x: 580, z: -80 };
            const angle = Math.random() * Math.PI * 2;
            const radius = 5 + Math.random() * 25;
            ped.position.x = sp.x + Math.cos(angle) * radius;
            ped.position.z = sp.z + Math.sin(angle) * radius;
          }, 8000);
        }
      });
    }

    // ============================================================
    // NEW: BIRD UPDATES
    // ============================================================
    birdsRef.current.forEach(b => {
      b.position.x += b.velocity.x * dt;
      b.position.y += b.velocity.y * dt;
      b.position.z += b.velocity.z * dt;
      b.wingPhase += dt * 8;
      // Random direction change occasionally
      if (Math.random() < 0.005) {
        b.velocity.x = (Math.random() - 0.5) * 8;
        b.velocity.z = (Math.random() - 0.5) * 8;
      }
      // Soft bounds
      if (Math.abs(b.position.x) > 600) b.velocity.x = -Math.sign(b.position.x) * 5;
      if (Math.abs(b.position.z) > 600) b.velocity.z = -Math.sign(b.position.z) * 5;
      if (b.position.y < 20) b.velocity.y = 0.5;
      if (b.position.y > 60) b.velocity.y = -0.5;
    });

    // ============================================================
    // STEERING
    // ============================================================
    const steerSpeedFactor = Math.max(0.14, 1.0 - (absoluteSpeedKmh / 210));
    const maxSteerAngle = PHYSICS.MAX_STEER * steerSpeedFactor;

    let targetSteer = 0;
    if (isA) targetSteer = maxSteerAngle;
    if (isD) targetSteer = -maxSteerAngle;

    if (currentState.damage > 40 || isBogging) {
      damageWobble.current += dt * 18;
      const severity = (currentState.damage > 40 ? (currentState.damage - 40) * 0.0035 : 0) +
                       (isBogging ? 0.04 * (1.0 - currentRpm / 1500) : 0);
      targetSteer += Math.sin(damageWobble.current) * severity;
    }

    let currentSteer = currentState.steeringAngle;
    if (targetSteer > currentSteer) currentSteer = Math.min(targetSteer, currentSteer + PHYSICS.STEER_SPEED * dt);
    else if (targetSteer < currentSteer) currentSteer = Math.max(targetSteer, currentSteer - PHYSICS.STEER_SPEED * dt);

    if (!isA && !isD) {
      const returnRate = PHYSICS.STEER_RETURN + absoluteSpeedKmh * PHYSICS.STEER_RETURN_SPEED_GAIN;
      if (currentSteer > 0) currentSteer = Math.max(0, currentSteer - returnRate * dt);
      else if (currentSteer < 0) currentSteer = Math.min(0, currentSteer + returnRate * dt);
    }

    // ============================================================
    // ENGINE FORCE
    // ============================================================
    let engineForce = 0;
    if (isEngineOn && currentGear !== 0 && clutchEngagement > 0.02) {
      const gearRatio = GEAR_RATIOS[currentGear];
      const torqueMultiplier = getTorqueMultiplier(currentRpm);
      let torque = throttle * PHYSICS.ENGINE_TORQUE * torqueMultiplier;

      if (isBogging) torque *= Math.max(0.1, currentRpm / BOG_RPM);
      if (currentRpm >= REDLINE_RPM - 100) torque = 0;

      engineForce = (torque * Math.abs(gearRatio) * FINAL_DRIVE * clutchEngagement) / WHEEL_RADIUS;
      engineForce *= Math.sign(gearRatio);

      // ============================================================
      // CREEP BEHAVIOR — real manual cars creep forward in 1st/R
      // at idle without throttle. This prevents instant stall when
      // the driver dumps the clutch at standstill (gives them time
      // to press throttle).
      // ============================================================
      if (throttle < 0.05 && absoluteSpeedKmh < 12 && (currentGear === 1 || currentGear === -1)) {
        const idleTorque = 80; // Nm at idle (enough to move the car slowly)
        const creepForce = (idleTorque * Math.abs(gearRatio) * FINAL_DRIVE * clutchEngagement) / WHEEL_RADIUS;
        engineForce += creepForce * Math.sign(gearRatio);
      }

      if (currentState.damage > 50) engineForce *= (1.0 - (currentState.damage - 50) * 0.015);
      // Overheating cuts torque
      if (isOverheating) engineForce *= 0.7;
    }

    // Engine braking
    let engineBrakingForce = 0;
    if (isEngineOn && currentGear !== 0 && clutchEngagement > 0.3 && throttle < 0.1 && Math.abs(forwardVelocity) > 0.3) {
      const gearRatio = GEAR_RATIOS[currentGear];
      const brakingTorque = ENGINE_BRAKING_TORQUE * clutchEngagement;
      engineBrakingForce = (brakingTorque * Math.abs(gearRatio) * FINAL_DRIVE) / WHEEL_RADIUS;
      engineBrakingForce *= Math.sign(gearRatio);
      if (Math.abs(forwardVelocity) > 0.1) {
        engineBrakingForce *= -Math.sign(forwardVelocity);
      } else {
        engineBrakingForce = 0;
      }
    }

    // Braking (with ABS simulation)
    let brakingForceTotal = brakes * PHYSICS.BRAKE_FORCE * weatherMod.brakeFactor;
    if (isHandbrake) brakingForceTotal += PHYSICS.HANDBRAKE_FORCE;

    // ABS — if braking hard and wheel would lock, pulse the brakes
    let absActive = false;
    if (brakes > 0.7 && absoluteSpeedKmh > 25 && Math.abs(lateralVelocity) < 0.5) {
      // Slip detection: rapid deceleration threshold
      const decel = brakingForceTotal / PHYSICS.MASS;
      if (decel > 8 && weatherMod.grip < 1.0) {
        absActive = true;
        brakingForceTotal *= 0.6 + 0.4 * Math.sin(performance.now() * 0.05); // pulse
      }
    }

    // TCS — if throttle high and wheels slipping (high lateral or low grip), cut power
    let tcsActive = false;
    if (throttle > 0.6 && weatherMod.grip < 0.8 && absoluteSpeedKmh < 30) {
      tcsActive = true;
      engineForce *= 0.5;
    }

    // Aerodynamic drag
    const speed = carVel.current.length();
    const dragForceMagnitude = PHYSICS.DRAG * speed * speed;
    const dragForce = speed > 0.01 ? carVel.current.clone().normalize().multiplyScalar(-dragForceMagnitude) : new THREE.Vector3();

    const rollingResistance = speed > 0.01 ? carVel.current.clone().normalize().multiplyScalar(-PHYSICS.ROLLING_RESISTANCE) : new THREE.Vector3();

    const totalForwardForceVec = currentHeadingVec.clone().multiplyScalar(engineForce);
    const engineBrakingVec = currentHeadingVec.clone().multiplyScalar(engineBrakingForce);

    let totalBrakingForceVec = new THREE.Vector3();
    if (speed > 0.1) {
      const maxBrake = (speed / dt) * PHYSICS.MASS;
      brakingForceTotal = Math.min(brakingForceTotal, maxBrake);
      totalBrakingForceVec = carVel.current.clone().normalize().multiplyScalar(-brakingForceTotal);
    } else if (brakingForceTotal > 0) {
      carVel.current.set(0, 0, 0);
      brakingForceTotal = 0;
    }

    // Lateral grip & drift
    // Slightly lower than before — the old value made the car feel glued
    // to the road (hard to slide/drift and unforgiving on quick direction
    // changes). This keeps it planted but lets weight transfer/drift feel
    // natural instead of snappy.
    const maxGrip = 7.6 * PHYSICS.GRAVITY * weatherMod.grip;
    const isRearWheelsLocked = isHandbrake && absoluteSpeedKmh > 10;
    const gripModifier = isRearWheelsLocked ? 0.22 : 1.0;
    const lateralGripFrictionLimit = maxGrip * gripModifier;

    const isDrifting = Math.abs(lateralVelocity) > (lateralGripFrictionLimit * dt * 2.0) || isRearWheelsLocked;

    const requiredLateralAccel = -lateralVelocity / dt;
    const actualLateralAccel = Math.abs(requiredLateralAccel) > lateralGripFrictionLimit
      ? Math.sign(requiredLateralAccel) * lateralGripFrictionLimit
      : requiredLateralAccel;
    const lateralFrictionForceVec = rightHeadingVec.clone().multiplyScalar(actualLateralAccel * PHYSICS.MASS);

    const netForceVec = new THREE.Vector3()
      .add(totalForwardForceVec)
      .add(engineBrakingVec)
      .add(totalBrakingForceVec)
      .add(dragForce)
      .add(rollingResistance)
      .add(lateralFrictionForceVec);

    const accelVec = netForceVec.divideScalar(PHYSICS.MASS);
    carVel.current.addScaledVector(accelVec, dt);

    if (!isW && !isS && carVel.current.length() < 0.15) carVel.current.set(0, 0, 0);

    // Yaw
    const wheelbase = 2.6;
    let targetYawRate = 0;
    if (Math.abs(currentSteer) > 0.02 && Math.abs(forwardVelocity) > 0.05) {
      targetYawRate = (forwardVelocity / wheelbase) * Math.sin(currentSteer);
    }

    if (isDrifting && Math.abs(forwardVelocity) > 2) {
      targetYawRate += (currentSteer * forwardVelocity * 0.015);
      targetYawRate -= (lateralVelocity * 0.08);
    }

    carYawRate.current = THREE.MathUtils.lerp(carYawRate.current, targetYawRate, dt * 8);
    carHeading.current += carYawRate.current * dt;

    // Integrate translation
    carPos.current.addScaledVector(carVel.current, dt);
    carPos.current.y = 0.12;

    // Odometer — track distance moved
    const distMoved = carVel.current.length() * dt; // m
    odometerRef.current += distMoved / 1000; // km
    tripMeterRef.current += distMoved / 1000;

    // Collisions
    checkCollisions();
    checkCheckpoints();

    // Speed limit detection
    const speedLimit = getNearestSpeedLimit(carPos.current.x, carPos.current.z);
    const isSpeeding = absoluteSpeedKmh > speedLimit + 10;

    // ============================================================
    // NEW: AUDIO UPDATES (horn, signal, wipers)
    // ============================================================
    carAudio.updateHorn(hornActiveRef.current);
    carAudio.updateSignal(turnSignalRef.current, dt);

    // Wiper swish
    if (wipersOnRef.current && (statsRef.current.weather === 'RAINY' || statsRef.current.weather === 'SNOWY')) {
      wiperTimerRef.current -= dt;
      if (wiperTimerRef.current <= 0) {
        wiperTimerRef.current = 1.2;
        carAudio.playWiperSwipe();
      }
    }

    // Seatbelt/door warning beep
    if ((!seatbeltOnRef.current && absoluteSpeedKmh > 5) || (!doorClosedRef.current && absoluteSpeedKmh > 5)) {
      warningBeepTimerRef.current -= dt;
      if (warningBeepTimerRef.current <= 0) {
        warningBeepTimerRef.current = 1.5;
        carAudio.playWarningBeep();
      }
    } else {
      warningBeepTimerRef.current = 0;
    }

    // Signal blink rate
    if (turnSignalRef.current !== 'OFF') {
      signalBlinkRef.current += dt;
      if (signalBlinkRef.current > 0.8) signalBlinkRef.current = 0;
    }

    // ============================================================
    // SYNC REFS
    // ============================================================
    isEngineOnRef.current = isEngineOn;
    isStalledRef.current = isStalled;
    carRpmRef.current = currentRpm;
    isBoggingRef.current = isBogging;

    const kmhSpeed = Math.round(absoluteSpeedKmh);

    setCarState(prev => ({
      ...prev,
      isEngineOn,
      speedKmh: kmhSpeed,
      rpm: Math.round(currentRpm),
      clutchPressed: clutchPedal > 0.5,
      clutchPosition: clutchPedal,
      throttleInput: throttle,
      brakeInput: brakes,
      handbrakeActive: isHandbrake,
      steeringAngle: currentSteer,
      isDrifting,
      isStalled,
      isBogging,
      isCranking,
      isGrinding: isGrindingRef.current,
      fuel: fuelRef.current,
      engineTemp: engineTempRef.current,
      headlightsOn: headlightsOnRef.current,
      highBeamOn: highBeamOnRef.current,
      turnSignal: turnSignalRef.current,
      seatbeltOn: seatbeltOnRef.current,
      doorClosed: doorClosedRef.current,
      hornActive: hornActiveRef.current,
      wipersOn: wipersOnRef.current,
      absActive,
      tcsActive,
      reverseLightsOn: currentGear === -1,
      odometer: odometerRef.current,
      tripMeter: tripMeterRef.current,
      isOverheating,
      isLowFuel,
      isDoorOpen: !doorClosedRef.current,
      isSeatbeltOff: !seatbeltOnRef.current,
      isSpeeding,
      currentSpeedLimit: speedLimit,
      handbrakeEngaged: handbrakeEngagedRef.current,
    }));

    carAudio.updateEngine(currentRpm, throttle, isEngineOn, absoluteSpeedKmh, isBogging);
    const slipSpeed = Math.abs(lateralVelocity);
    carAudio.updateScreech(isDrifting ? slipSpeed : 0);

    if (statsRef.current.isStarted && !statsRef.current.isFinished) {
      setStats(prev => ({ ...prev, timer: prev.timer + dt }));
    }
    if (!statsRef.current.isStarted && isW) {
      setStats(prev => ({ ...prev, isStarted: true }));
    }
  };

  // ============================================================
  // COLLISIONS — now includes NPC cars
  // ============================================================
  const checkCollisions = () => {
    const carRadius = 1.9;
    // Softer, smoother bumps — enough to still feel like an impact,
    // but not a violent snap-stop against every obstacle.
    const recoilFactor = -0.32;

    obstacleList.current.forEach((obs) => {
      const dist = carPos.current.distanceTo(obs.position);
      const minDist = carRadius + obs.radius;
      if (dist < minDist) {
        const normalVec = new THREE.Vector3().subVectors(carPos.current, obs.position).normalize();
        const overlap = minDist - dist;
        carPos.current.addScaledVector(normalVec, overlap);
        const relVel = carVel.current.clone();
        const normalSpeed = relVel.dot(normalVec);
        if (normalSpeed < 0) {
          const intensity = Math.abs(normalSpeed) / 15;
          if (intensity > 0.15) {
            carAudio.playCrash(intensity);
            spawnSparksParticles(carPos.current, normalVec);
            const damageCaused = Math.round(intensity * 22);
            setCarState(prev => ({ ...prev, damage: Math.min(100, prev.damage + damageCaused) }));
          }
          carVel.current.addScaledVector(normalVec, normalSpeed * recoilFactor);
          carYawRate.current += normalVec.x * 1.1;
        }
      }
    });

    // NPC car collisions
    if (statsRef.current.npcTrafficEnabled) {
      npcCarsRef.current.forEach((npc) => {
        const dist = Math.hypot(carPos.current.x - npc.position.x, carPos.current.z - npc.position.z);
        const minDist = carRadius + 2.0;
        if (dist < minDist) {
          const normalVec = new THREE.Vector3(
            carPos.current.x - npc.position.x, 0, carPos.current.z - npc.position.z
          ).normalize();
          const overlap = minDist - dist;
          carPos.current.addScaledVector(normalVec, overlap);
          const normalSpeed = carVel.current.dot(normalVec);
          if (normalSpeed < 0) {
            const intensity = Math.abs(normalSpeed) / 12;
            if (intensity > 0.1) {
              carAudio.playCrash(intensity);
              setCarState(prev => ({ ...prev, damage: Math.min(100, prev.damage + Math.round(intensity * 14)) }));
              setStats(prev => ({ ...prev, npcCollisions: prev.npcCollisions + 1 }));
            }
            carVel.current.addScaledVector(normalVec, normalSpeed * -0.28);
            // Slow down NPC too
            npc.speed *= 0.6;
          }
        }
      });
    }
  };

  const checkCheckpoints = () => {
    const activeIdx = statsRef.current.checkpointIdx;
    if (activeIdx >= currentCheckpoints.current.length) return;

    const activeCP = currentCheckpoints.current[activeIdx];
    const distToCP = carPos.current.distanceTo(activeCP.position);

    if (distToCP < activeCP.width / 2) {
      const isFinal = activeIdx === currentCheckpoints.current.length - 1;
      if (isFinal) {
        setStats(prev => {
          const currentBest = prev.bestTime;
          const finishedTime = prev.timer;
          const newBest = currentBest === null ? finishedTime : Math.min(currentBest, finishedTime);
          return { ...prev, checkpointIdx: activeIdx + 1, isFinished: true, bestTime: newBest };
        });
      } else {
        setStats(prev => ({ ...prev, checkpointIdx: activeIdx + 1 }));
        const targetGate = checkpointMeshesRef.current[activeIdx];
        if (targetGate) {
          const mat = targetGate.material as THREE.MeshBasicMaterial;
          mat.color.setHex(0x00ff88);
          mat.opacity = 0.9;
        }
        carAudio.playGearShift();
      }
    }
  };

  const spawnSparksParticles = (position: THREE.Vector3, normal: THREE.Vector3) => {
    if (!sparkParticlesRef.current) return;
    const sparkCount = 35;
    const sparkGeo = new THREE.SphereGeometry(0.06, 4, 4);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true });
    for (let i = 0; i < sparkCount; i++) {
      const spark = new THREE.Mesh(sparkGeo, sparkMat.clone());
      spark.position.copy(position);
      const vel = normal.clone().multiplyScalar(Math.random() * 8 + 3);
      vel.x += (Math.random() - 0.5) * 6;
      vel.y += Math.random() * 5 + 1;
      vel.z += (Math.random() - 0.5) * 6;
      (spark as any).velocity = vel;
      (spark as any).life = 1.0;
      sparkParticlesRef.current.add(spark);
    }
  };

  // ============================================================
  // VISUAL UPDATES
  // ============================================================
  const updateVisuals = () => {
    const dt = 0.016;

    if (carMeshRef.current) {
      carMeshRef.current.position.copy(carPos.current);
      carMeshRef.current.rotation.set(0, carHeading.current, 0);
    }

    const relativeSpeed = carState.speedKmh / 3.6;
    const tireSpinAngleRate = (relativeSpeed / 0.42) * dt;

    if (wheelFLRef.current && wheelFRRef.current && wheelRLRef.current && wheelRRRef.current) {
      wheelFLRef.current.rotation.y = carState.steeringAngle;
      wheelFRRef.current.rotation.y = carState.steeringAngle;
      wheelFLRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelFRRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelRLRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelRRRef.current.children[0].rotation.x += tireSpinAngleRate;
    }

    if (steeringWheelMeshRef.current) {
      steeringWheelMeshRef.current.rotation.z = carState.steeringAngle * 3.5;
    }

    if (shifterMeshRef.current) {
      let targetZ = 0;
      let targetX = 0;
      if (carState.gear === -1) { targetZ = -0.15; targetX = -0.15; }
      else if (carState.gear === 1) { targetZ = -0.15; targetX = 0.15; }
      else if (carState.gear === 2) { targetZ = -0.15; targetX = -0.15; }
      else if (carState.gear === 3) { targetZ = 0.0; targetX = 0.15; }
      else if (carState.gear === 4) { targetZ = 0.0; targetX = -0.15; }
      else if (carState.gear === 5) { targetZ = 0.15; targetX = 0.15; }
      else if (carState.gear === 6) { targetZ = 0.15; targetX = -0.15; }
      shifterMeshRef.current.rotation.set(targetX, 0, targetZ);
    }

    // Exhaust smoke
    if (carState.isEngineOn && smokeParticlesRef.current && carMeshRef.current) {
      const revVolume = carState.rpm / REDLINE_RPM;
      const rate = revVolume > 0.6 ? 2 : 1;
      for (let i = 0; i < rate; i++) {
        const pGeo = new THREE.SphereGeometry(0.1 + Math.random() * 0.1, 4, 4);
        const pMat = new THREE.MeshBasicMaterial({
          color: carState.isOverheating ? 0x553333 : 0x999999,
          transparent: true,
          opacity: carState.isOverheating ? 0.55 : 0.35,
        });
        const p = new THREE.Mesh(pGeo, pMat);
        const offsetLeft = new THREE.Vector3(-0.5, 0.1, -2.15).applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
        p.position.copy(carPos.current).add(offsetLeft);
        const driftDir = new THREE.Vector3(0, 0.5, -3)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current)
          .multiplyScalar(0.4 + Math.random() * 0.6);
        (p as any).velocity = driftDir;
        (p as any).life = 1.0;
        smokeParticlesRef.current.add(p);
      }
    }

    // Drift smoke
    if (carState.isDrifting && smokeParticlesRef.current && carMeshRef.current) {
      for (let i = 0; i < 3; i++) {
        const pGeo = new THREE.SphereGeometry(0.18 + Math.random() * 0.18, 5, 5);
        const pMat = new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0.28 });
        const p = new THREE.Mesh(pGeo, pMat);
        const wheelSide = Math.random() > 0.5 ? -0.95 : 0.95;
        const wheelOffset = new THREE.Vector3(wheelSide, 0.05, -1.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
        p.position.copy(carPos.current).add(wheelOffset);
        const driftDir = new THREE.Vector3((Math.random() - 0.5) * 1.5, Math.random() * 0.8 + 0.3, -Math.random() * 2)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
        (p as any).velocity = driftDir;
        (p as any).life = 1.0;
        smokeParticlesRef.current.add(p);
      }

      if (skidmarksGroupRef.current) {
        const markGeo = new THREE.BoxGeometry(0.32, 0.005, 0.5);
        const markMat = new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, opacity: 0.45 });
        [-0.95, 0.95].forEach((wheelSide) => {
          const mark = new THREE.Mesh(markGeo, markMat);
          const offset = new THREE.Vector3(wheelSide, -0.05, -1.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
          mark.position.copy(carPos.current).add(offset);
          mark.rotation.y = carHeading.current;
          skidmarksGroupRef.current?.add(mark);
        });
        if (skidmarksGroupRef.current.children.length > 500) {
          skidmarksGroupRef.current.remove(skidmarksGroupRef.current.children[0]);
        }
      }
    }

    // Animate smoke & sparks
    if (smokeParticlesRef.current) {
      for (let i = smokeParticlesRef.current.children.length - 1; i >= 0; i--) {
        const p = smokeParticlesRef.current.children[i] as any;
        p.position.addScaledVector(p.velocity, dt);
        p.life -= dt * 1.5;
        p.scale.addScalar(dt * 0.9);
        p.material.opacity = p.life * 0.45;
        if (p.life <= 0) smokeParticlesRef.current.remove(p);
      }
    }

    if (sparkParticlesRef.current) {
      for (let i = sparkParticlesRef.current.children.length - 1; i >= 0; i--) {
        const s = sparkParticlesRef.current.children[i] as any;
        s.position.addScaledVector(s.velocity, dt);
        s.velocity.y -= PHYSICS.GRAVITY * dt;
        s.life -= dt * 2.2;
        s.material.opacity = s.life;
        if (s.life <= 0) sparkParticlesRef.current.remove(s);
      }
    }

    // Rain
    if (rainSystemRef.current) {
      const geom = rainSystemRef.current.geometry;
      const positions = geom.attributes.position.array as Float32Array;
      const velocities = (rainSystemRef.current as any).velocities;
      for (let i = 1; i < positions.length; i += 3) {
        const velIdx = Math.floor(i / 3);
        positions[i] -= velocities[velIdx] * dt;
        if (positions[i] <= 0.05) positions[i] = Math.random() * 60 + 20;
      }
      geom.attributes.position.needsUpdate = true;
    }

    // Snow
    if (snowSystemRef.current) {
      const geom = snowSystemRef.current.geometry;
      const positions = geom.attributes.position.array as Float32Array;
      const velocities = (snowSystemRef.current as any).velocities;
      for (let i = 0; i < positions.length; i += 3) {
        const velIdx = Math.floor(i / 3);
        positions[i + 1] -= velocities[velIdx] * dt;
        positions[i] += Math.sin(performance.now() * 0.001 + i) * dt * 0.5; // gentle sway
        if (positions[i + 1] <= 0.05) {
          positions[i + 1] = Math.random() * 60 + 20;
          positions[i] = Math.random() * 400 - 200;
          positions[i + 2] = Math.random() * 400 - 200;
        }
      }
      geom.attributes.position.needsUpdate = true;
    }

    // ============================================================
    // HEADLIGHT & BRAKE LIGHT & REVERSE LIGHT updates
    // ============================================================
    const isNight = statsRef.current.weather === 'NIGHT' || (sunRef.current && sunRef.current.position.y < 0);
    const headlightIntensity = carState.headlightsOn
      ? (isNight ? (carState.highBeamOn ? 60 : 35) : (carState.highBeamOn ? 25 : 12))
      : 0;

    headlightsRef.current.forEach((spot) => {
      spot.intensity = headlightIntensity;
      spot.angle = carState.highBeamOn ? Math.PI / 4 : Math.PI / 5;
      spot.distance = carState.highBeamOn ? 100 : 60;
    });
    headlightMeshesRef.current.forEach(m => {
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.color.setHex(carState.headlightsOn ? (carState.highBeamOn ? 0xffffee : 0xffeeaa) : 0x444433);
    });

    const isBraking = keysPressed.current['s'] || keysPressed.current['ArrowDown'] || carState.handbrakeActive;
    brakeLightsRef.current.forEach((light) => {
      const mat = light.material as THREE.MeshStandardMaterial;
      if (isBraking) {
        mat.emissive.setHex(0xff0000);
        mat.emissiveIntensity = 4.0;
        mat.color.setHex(0xff3333);
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0.0;
        mat.color.setHex(0x550000);
      }
    });

    // Reverse lights
    reverseLightsRef.current.forEach((light) => {
      const mat = light.material as THREE.MeshStandardMaterial;
      if (carState.reverseLightsOn) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 2.0;
        mat.color.setHex(0xffffff);
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0.0;
        mat.color.setHex(0x222222);
      }
    });

    // Turn signal blink — visually pulse the indicator meshes
    const sigOn = signalBlinkRef.current < 0.4;
    const setSig = (mesh: THREE.Mesh | null, on: boolean) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (on) {
        mat.emissive.setHex(0xff8800);
        mat.emissiveIntensity = 3.0;
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    };
    const leftOn = (carState.turnSignal === 'LEFT' || carState.turnSignal === 'HAZARD') && sigOn;
    const rightOn = (carState.turnSignal === 'RIGHT' || carState.turnSignal === 'HAZARD') && sigOn;
    setSig(turnSignalFLRef.current, leftOn);
    setSig(turnSignalRLRef.current, leftOn);
    setSig(turnSignalFRRef.current, rightOn);
    setSig(turnSignalRRRef.current, rightOn);

    // ============================================================
    // NPC MESH UPDATES
    // ============================================================
    if (statsRef.current.npcTrafficEnabled) {
      npcMeshesRef.current.forEach((mesh, idx) => {
        const npc = npcCarsRef.current[idx];
        if (!npc) return;
        mesh.position.set(npc.position.x, npc.position.y, npc.position.z);
        mesh.rotation.y = npc.heading;
        mesh.visible = npc.isAlive;
      });
    } else {
      npcMeshesRef.current.forEach(m => { m.visible = false; });
    }

    // Pedestrian mesh updates
    if (statsRef.current.pedestriansEnabled) {
      pedestrianMeshesRef.current.forEach((mesh, idx) => {
        const ped = pedestriansRef.current[idx];
        if (!ped) return;
        mesh.position.set(ped.position.x, ped.position.y, ped.position.z);
        mesh.rotation.y = ped.heading;
        mesh.visible = ped.isAlive;
        // Animate legs/arms
        const legL = mesh.getObjectByName('legL');
        const legR = mesh.getObjectByName('legR');
        const armL = mesh.getObjectByName('armL');
        const armR = mesh.getObjectByName('armR');
        if (legL) legL.rotation.x = Math.sin(ped.walkPhase) * 0.5;
        if (legR) legR.rotation.x = -Math.sin(ped.walkPhase) * 0.5;
        if (armL) armL.rotation.x = -Math.sin(ped.walkPhase) * 0.4;
        if (armR) armR.rotation.x = Math.sin(ped.walkPhase) * 0.4;
      });
    } else {
      pedestrianMeshesRef.current.forEach(m => { m.visible = false; });
    }

    // Bird mesh updates
    birdMeshesRef.current.forEach((mesh, idx) => {
      const b = birdsRef.current[idx];
      if (!b) return;
      mesh.position.set(b.position.x, b.position.y, b.position.z);
      const wingL = mesh.getObjectByName('wingL');
      const wingR = mesh.getObjectByName('wingR');
      if (wingL) wingL.rotation.z = Math.sin(b.wingPhase) * 0.6;
      if (wingR) wingR.rotation.z = -Math.sin(b.wingPhase) * 0.6;
    });

    // Traffic light mesh updates
    trafficLightMeshesRef.current.forEach((mesh, idx) => {
      const tl = trafficLightsRef.current[idx];
      if (!tl) return;
      const redMat = (mesh as any).redLight.material as THREE.MeshStandardMaterial;
      const yellowMat = (mesh as any).yellowLight.material as THREE.MeshStandardMaterial;
      const greenMat = (mesh as any).greenLight.material as THREE.MeshStandardMaterial;
      redMat.emissive.setHex(0x000000); redMat.emissiveIntensity = 0;
      yellowMat.emissive.setHex(0x000000); yellowMat.emissiveIntensity = 0;
      greenMat.emissive.setHex(0x000000); greenMat.emissiveIntensity = 0;
      if (tl.state === 'RED') { redMat.emissive.setHex(0xff0000); redMat.emissiveIntensity = 2; }
      else if (tl.state === 'YELLOW') { yellowMat.emissive.setHex(0xffff00); yellowMat.emissiveIntensity = 2; }
      else { greenMat.emissive.setHex(0x00ff00); greenMat.emissiveIntensity = 2; }
    });

    // Camera
    updateCameraPosition();
  };

  const updateCameraPosition = () => {
    if (!mainCameraRef.current || !carMeshRef.current) return;
    const currentCarPos = carPos.current;

    if (statsRef.current.cameraView === 'CHASE') {
      const trailDistance = 6.8 + (carStateRef.current.speedKmh * 0.015);
      const trailHeight = 1.95 + (carStateRef.current.speedKmh * 0.005);
      const cameraHeadingOffset = carHeading.current;
      const idealCamPos = new THREE.Vector3(
        currentCarPos.x - Math.sin(cameraHeadingOffset) * trailDistance,
        currentCarPos.y + trailHeight,
        currentCarPos.z - Math.cos(cameraHeadingOffset) * trailDistance
      );
      mainCameraRef.current.position.lerp(idealCamPos, 0.08);
      const lookTarget = currentCarPos.clone().add(
        new THREE.Vector3(Math.sin(cameraHeadingOffset), 0.2, Math.cos(cameraHeadingOffset)).multiplyScalar(1.5)
      );
      cameraLookTargetRef.current.lerp(lookTarget, 0.1);
      mainCameraRef.current.lookAt(cameraLookTargetRef.current);
    } else if (statsRef.current.cameraView === 'COCKPIT') {
      const relativeCabinPos = new THREE.Vector3(-0.35, 0.72, 0.18);
      const absoluteCabinPos = relativeCabinPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current).add(currentCarPos);
      mainCameraRef.current.position.copy(absoluteCabinPos);
      const forwardHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), -0.05, Math.cos(carHeading.current));
      const lookTarget = absoluteCabinPos.clone().add(forwardHeadingVec.multiplyScalar(10.0));
      mainCameraRef.current.lookAt(lookTarget);
    } else if (statsRef.current.cameraView === 'BUMPER') {
      const relativeBumperPos = new THREE.Vector3(0, 0.35, 2.15);
      const absoluteBumperPos = relativeBumperPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current).add(currentCarPos);
      mainCameraRef.current.position.copy(absoluteBumperPos);
      const forwardHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), 0.02, Math.cos(carHeading.current));
      const lookTarget = absoluteBumperPos.clone().add(forwardHeadingVec.multiplyScalar(20.0));
      mainCameraRef.current.lookAt(lookTarget);
    } else if (statsRef.current.cameraView === 'DRONE') {
      // Top-down drone camera
      const targetPos = new THREE.Vector3(currentCarPos.x, currentCarPos.y + 35, currentCarPos.z - 5);
      mainCameraRef.current.position.lerp(targetPos, 0.05);
      mainCameraRef.current.lookAt(currentCarPos);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none outline-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
