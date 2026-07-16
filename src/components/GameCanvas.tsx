import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { carAudio } from '../audio';
import { TRACK_POINTS, generateObstacles, getCheckpoints, PHYSICS, GEAR_RATIOS, REDLINE_RPM, IDLE_RPM, MAX_RPM, getWeatherModifier, ObstacleData, TrackCheckpoint, FINAL_DRIVE } from '../physics';
import { CarState, GameStats, WeatherType } from '../types';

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

  // High performance physics refs to avoid asynchronous state lag in simulation
  const isEngineOnRef = useRef<boolean>(carState.isEngineOn);
  const isStalledRef = useRef<boolean>(carState.isStalled);
  const carRpmRef = useRef<number>(carState.rpm);
  const carGearRef = useRef<number>(carState.gear);

  // Synchronize baseline refs on mount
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
  const carHeading = useRef<number>(Math.PI); // facing south
  const carYawRate = useRef<number>(0);
  const steeringInput = useRef<number>(0);
  const isCranking = useRef<boolean>(false);
  const currentCheckpoints = useRef<TrackCheckpoint[]>(getCheckpoints());
  const obstacleList = useRef<ObstacleData[]>(generateObstacles());
  
  // Throttle wobble from damage
  const damageWobble = useRef<number>(0);

  // Three.js References for Animation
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
  const brakeLightsRef = useRef<THREE.Mesh[]>([]);
  const rainSystemRef = useRef<THREE.Points | null>(null);
  const smokeParticlesRef = useRef<THREE.Group | null>(null);
  const sparkParticlesRef = useRef<THREE.Group | null>(null);
  const skidmarksGroupRef = useRef<THREE.Group | null>(null);

  // Dynamic mesh references for obstacles and checkpoints
  const obstacleMeshesRef = useRef<THREE.Mesh[]>([]);
  const checkpointMeshesRef = useRef<THREE.Mesh[]>([]);

  // Cleanup & Resize Observer
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    // 1. Initial Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Apply background & fog based on weather
    const weatherMod = getWeatherModifier(stats.weather);
    scene.background = new THREE.Color(weatherMod.weatherEffectColor);
    scene.fog = new THREE.FogExp2(weatherMod.weatherEffectColor, stats.weather === 'FOGGY' ? 0.025 : 0.002);

    // Renderer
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
    rendererRef.current = renderer;

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    mainCameraRef.current = camera;

    // 2. Lights Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, stats.weather === 'SUNNY' ? 0.6 : 0.25);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaed, stats.weather === 'SUNNY' ? 1.2 : 0.4);
    sunLight.position.set(100, 150, 50);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1028;
    sunLight.shadow.mapSize.height = 1028;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 500;
    const d = 150;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    // 3. Build Road / Environment
    buildEnvironment(scene);

    // 4. Build Car Model
    buildCarModel(scene);

    // 5. Particles Group
    const smokeGroup = new THREE.Group();
    scene.add(smokeGroup);
    smokeParticlesRef.current = smokeGroup;

    const sparkGroup = new THREE.Group();
    scene.add(sparkGroup);
    sparkParticlesRef.current = sparkGroup;

    const skidmarksGroup = new THREE.Group();
    scene.add(skidmarksGroup);
    skidmarksGroupRef.current = skidmarksGroup;

    // 6. Rain System (for Rainy weather)
    if (stats.weather === 'RAINY') {
      buildRainSystem(scene);
    }

    // Initialize clock
    clockRef.current.start();

    // Resize handling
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

    // Begin Animation Loop
    let animationFrameId = requestAnimationFrame(animate);

    // Core Animation Frame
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
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      // Clean up sound screeches if unmounted
      carAudio.updateScreech(0);
    };
  }, [stats.weather]);

  // Handle weather changes in real time
  useEffect(() => {
    if (!sceneRef.current) return;
    const weatherMod = getWeatherModifier(stats.weather);
    sceneRef.current.background = new THREE.Color(weatherMod.weatherEffectColor);
    sceneRef.current.fog = new THREE.FogExp2(weatherMod.weatherEffectColor, stats.weather === 'FOGGY' ? 0.025 : 0.002);

    // Toggle Rain system
    if (stats.weather === 'RAINY') {
      if (!rainSystemRef.current) {
        buildRainSystem(sceneRef.current);
      }
    } else {
      if (rainSystemRef.current) {
        sceneRef.current.remove(rainSystemRef.current);
        rainSystemRef.current = null;
      }
    }
  }, [stats.weather]);

  // Listeners for manual gear shifters and other triggers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysPressed.current[e.key] = true;
      keysPressed.current[key] = true;

      // Handle Instant Toggles on Keydown to avoid repeat fires
      if (key === 'i') {
        // Toggle engine ignition
        if (isEngineOnRef.current) {
          isEngineOnRef.current = false;
          carRpmRef.current = 0;
          setCarState(prev => ({ ...prev, isEngineOn: false, rpm: 0 }));
        } else if (!isCranking.current && !isEngineOnRef.current) {
          startEngineSequence();
        }
      }

      if (key === 'c') {
        // Switch Camera view
        setStats(prev => {
          let nextView: 'CHASE' | 'COCKPIT' | 'BUMPER' = 'CHASE';
          if (prev.cameraView === 'CHASE') nextView = 'COCKPIT';
          else if (prev.cameraView === 'COCKPIT') nextView = 'BUMPER';
          return { ...prev, cameraView: nextView };
        });
      }

      if (key === 'q') {
        // Gear down
        if (!isEngineOnRef.current) return;
        const isShift = keysPressed.current['Shift'] || keysPressed.current['shift'];
        if (statsRef.current.clutchInputActive && !isShift) {
          // Shifting gears without clutching leads to engine stalling with a jerk
          carAudio.playCrash(0.25);
          carVel.current.multiplyScalar(0.6);
          isEngineOnRef.current = false;
          isStalledRef.current = true;
          carRpmRef.current = 0;
          setCarState(prev => ({ ...prev, isEngineOn: false, isStalled: true, rpm: 0 }));
          return;
        }
        const nextGear = Math.max(-1, carGearRef.current - 1);
        if (nextGear !== carGearRef.current) {
          carAudio.playGearShift();
          // Free RPM adjustment on shift
          let newRpm = carRpmRef.current;
          if (nextGear === 0) {
            newRpm = IDLE_RPM + 200;
          } else if (carGearRef.current > 0 && nextGear > 0) {
            newRpm = Math.min(REDLINE_RPM, carRpmRef.current * (GEAR_RATIOS[carGearRef.current] / GEAR_RATIOS[nextGear]));
          }
          carGearRef.current = nextGear;
          carRpmRef.current = newRpm;
          setCarState(prev => ({ ...prev, gear: nextGear, rpm: newRpm }));
        }
      }

      if (key === 'e') {
        // Gear up
        if (!isEngineOnRef.current) return;
        const isShift = keysPressed.current['Shift'] || keysPressed.current['shift'];
        if (statsRef.current.clutchInputActive && !isShift) {
          // Shifting gears without clutching leads to engine stalling with a jerk
          carAudio.playCrash(0.25);
          carVel.current.multiplyScalar(0.6);
          isEngineOnRef.current = false;
          isStalledRef.current = true;
          carRpmRef.current = 0;
          setCarState(prev => ({ ...prev, isEngineOn: false, isStalled: true, rpm: 0 }));
          return;
        }
        const nextGear = Math.min(6, carGearRef.current + 1);
        if (nextGear !== carGearRef.current) {
          carAudio.playGearShift();
          let newRpm = carRpmRef.current;
          if (carGearRef.current === 0 && nextGear > 0) {
            newRpm = IDLE_RPM;
          } else if (carGearRef.current > 0 && nextGear > 0) {
            newRpm = Math.max(IDLE_RPM, carRpmRef.current * (GEAR_RATIOS[carGearRef.current] / GEAR_RATIOS[nextGear]));
          }
          carGearRef.current = nextGear;
          carRpmRef.current = newRpm;
          setCarState(prev => ({ ...prev, gear: nextGear, rpm: newRpm }));
        }
      }

      if (key === 'r') {
        // Reset Car to origin
        resetCar();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Sequence of starting engine ignition
  const startEngineSequence = () => {
    isCranking.current = true;
    carAudio.playStarter();
    
    setTimeout(() => {
      isCranking.current = false;
      
      const isShift = keysPressed.current['Shift'] || keysPressed.current['shift'];
      const isClutchActive = statsRef.current.clutchInputActive;
      const currentGear = carGearRef.current;
      
      if (isClutchActive && currentGear !== 0 && !isShift) {
        // Jerk forward or backward and stall!
        carAudio.playCrash(0.45); // Heavy starter jerk metal sound
        
        const dir = currentGear === -1 ? -1 : 1;
        const forwardVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
        carVel.current.addScaledVector(forwardVec, dir * 4.5); // Violent leap forward/backward
        
        isEngineOnRef.current = false;
        isStalledRef.current = true;
        carRpmRef.current = 0;

        setCarState(prev => ({
          ...prev,
          isEngineOn: false,
          isStalled: true,
          rpm: 0
        }));
      } else {
        // Successfully started! Keep the current gear.
        isEngineOnRef.current = true;
        isStalledRef.current = false;
        carRpmRef.current = IDLE_RPM;

        setCarState(prev => ({
          ...prev,
          isEngineOn: true,
          rpm: IDLE_RPM,
          isStalled: false
        }));
      }
    }, 700);
  };

  // Reset car position back to start
  const resetCar = () => {
    carPos.current.set(0, 0.4, 0);
    carVel.current.set(0, 0, 0);
    carHeading.current = Math.PI;
    carYawRate.current = 0;
    
    isEngineOnRef.current = false;
    isStalledRef.current = false;
    carRpmRef.current = 0;
    carGearRef.current = 0;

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
    }));

    setStats(prev => ({
      ...prev,
      checkpointIdx: 0,
      isFinished: false,
      timer: 0,
      isStarted: false,
    }));
  };

  // 3D Visual construction methods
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

    // Cache speeds as custom property
    (rainPoints as any).velocities = velocities;
  };

  const buildCarModel = (scene: THREE.Scene) => {
    const carGroup = new THREE.Group();
    carGroup.castShadow = true;
    carGroup.receiveShadow = true;

    // Sports car dynamic parameters
    const bodyColor = 0xe61c1c; // Sporty red paint
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: bodyColor,
      roughness: 0.15,
      metalness: 0.75,
    });

    const carbonMaterial = new THREE.MeshStandardMaterial({
      color: 0x222222,
      roughness: 0.4,
      metalness: 0.3,
    });

    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0x111115,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.75,
    });

    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: 0x181818,
      roughness: 0.85,
    });

    const alloyMaterial = new THREE.MeshStandardMaterial({
      color: 0xb5b5b5,
      metalness: 0.9,
      roughness: 0.2,
    });

    // Main Car Chassis
    const chassisGeo = new THREE.BoxGeometry(1.8, 0.4, 4.4);
    const chassis = new THREE.Mesh(chassisGeo, metalMaterial);
    chassis.position.y = 0.25;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    carGroup.add(chassis);

    // Car Cabin (Cockpit shell)
    const cabinGeo = new THREE.BoxGeometry(1.4, 0.5, 2.0);
    const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
    cabin.position.set(0, 0.65, -0.2);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Rear wing spoiler
    const wingPostGeo = new THREE.BoxGeometry(0.08, 0.3, 0.08);
    const postL = new THREE.Mesh(wingPostGeo, carbonMaterial);
    postL.position.set(-0.7, 0.5, -2.0);
    const postR = postL.clone();
    postR.position.x = 0.7;
    carGroup.add(postL);
    carGroup.add(postR);

    const wingFlapGeo = new THREE.BoxGeometry(1.8, 0.05, 0.4);
    const wingFlap = new THREE.Mesh(wingFlapGeo, carbonMaterial);
    wingFlap.position.set(0, 0.65, -2.0);
    wingFlap.castShadow = true;
    carGroup.add(wingFlap);

    // Headlights visual glasses
    const lightGeo = new THREE.BoxGeometry(0.2, 0.1, 0.1);
    const lightMaterial = new THREE.MeshBasicMaterial({ color: 0xffffee });
    const headlightL = new THREE.Mesh(lightGeo, lightMaterial);
    headlightL.position.set(-0.7, 0.3, 2.15);
    const headlightR = headlightL.clone();
    headlightR.position.x = 0.7;
    carGroup.add(headlightL);
    carGroup.add(headlightR);

    // Actual headlights Spotlights (casting beams in rainy/foggy nights!)
    const spotL = new THREE.SpotLight(0xfffaed, 15, 60, Math.PI / 5, 0.5, 1.0);
    spotL.position.set(-0.7, 0.3, 2.15);
    spotL.castShadow = true;
    spotL.shadow.mapSize.width = 512;
    spotL.shadow.mapSize.height = 512;
    
    // Create an target object for headlight direction
    const lightTargetL = new THREE.Object3D();
    lightTargetL.position.set(-0.7, 0.0, 20.0);
    carGroup.add(lightTargetL);
    spotL.target = lightTargetL;

    const spotR = spotL.clone();
    spotR.position.x = 0.7;
    const lightTargetR = new THREE.Object3D();
    lightTargetR.position.set(0.7, 0.0, 20.0);
    carGroup.add(lightTargetR);
    spotR.target = lightTargetR;

    carGroup.add(spotL);
    carGroup.add(spotR);
    headlightsRef.current = [spotL, spotR];

    // Brake lights
    const brakeGeo = new THREE.BoxGeometry(0.2, 0.08, 0.05);
    const brakeMatL = new THREE.MeshStandardMaterial({ color: 0x660000, roughness: 0.5 });
    const brakeMatR = new THREE.MeshStandardMaterial({ color: 0x660000, roughness: 0.5 });

    const brakeL = new THREE.Mesh(brakeGeo, brakeMatL);
    brakeL.position.set(-0.7, 0.35, -2.18);
    const brakeR = new THREE.Mesh(brakeGeo, brakeMatR);
    brakeR.position.set(0.7, 0.35, -2.18);
    carGroup.add(brakeL);
    carGroup.add(brakeR);
    brakeLightsRef.current = [brakeL, brakeR];

    // Exhaust pipes (Emits visual soot/smoke)
    const exhaustGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8);
    exhaustGeo.rotateX(Math.PI / 2);
    const exhaustL = new THREE.Mesh(exhaustGeo, alloyMaterial);
    exhaustL.position.set(-0.5, 0.1, -2.15);
    const exhaustR = exhaustL.clone();
    exhaustR.position.x = 0.5;
    carGroup.add(exhaustL);
    carGroup.add(exhaustR);

    // Double Exhaust Backfire point helper
    const exhaustLNode = new THREE.Object3D();
    exhaustLNode.position.set(-0.5, 0.1, -2.3);
    carGroup.add(exhaustLNode);

    // 4 Wheels
    const tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 16);
    tireGeo.rotateZ(Math.PI / 2);
    
    // Tire tread line texture helper
    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.34, 12);
    rimGeo.rotateZ(Math.PI / 2);

    const makeWheelGroup = (isFront: boolean) => {
      const wheelNode = new THREE.Group();
      const tire = new THREE.Mesh(tireGeo, wheelMaterial);
      const rim = new THREE.Mesh(rimGeo, alloyMaterial);
      
      // Brake Caliper
      const caliperGeo = new THREE.BoxGeometry(0.1, 0.18, 0.15);
      const caliperMat = new THREE.MeshBasicMaterial({ color: 0xdd1111 });
      const caliper = new THREE.Mesh(caliperGeo, caliperMat);
      caliper.position.set(0, 0.15, 0);

      wheelNode.add(tire);
      wheelNode.add(rim);
      wheelNode.add(caliper);
      wheelNode.castShadow = true;
      return wheelNode;
    };

    const wheelFL = makeWheelGroup(true);
    wheelFL.position.set(-0.95, 0.1, 1.4);
    carGroup.add(wheelFL);
    wheelFLRef.current = wheelFL;

    const wheelFR = makeWheelGroup(true);
    wheelFR.position.set(0.95, 0.1, 1.4);
    carGroup.add(wheelFR);
    wheelFRRef.current = wheelFR;

    const wheelRL = makeWheelGroup(false);
    wheelRL.position.set(-0.95, 0.1, -1.4);
    carGroup.add(wheelRL);
    wheelRLRef.current = wheelRL;

    const wheelRR = makeWheelGroup(false);
    wheelRR.position.set(0.95, 0.1, -1.4);
    carGroup.add(wheelRR);
    wheelRRRef.current = wheelRR;

    // Interior Cockpit dashboard objects (Rendered in Cockpit view)
    const dashboardGroup = new THREE.Group();
    dashboardGroup.position.set(0, 0.45, 0.3); // Inside cabin front

    // Dash plastic base
    const dashBaseGeo = new THREE.BoxGeometry(1.2, 0.25, 0.4);
    const dashBase = new THREE.Mesh(dashBaseGeo, carbonMaterial);
    dashboardGroup.add(dashBase);

    // Steering wheel rim
    const steerWheelGroup = new THREE.Group();
    steerWheelGroup.position.set(-0.35, 0.15, -0.15); // Left hand drive
    steerWheelGroup.rotation.x = -Math.PI / 6;

    const ringGeo = new THREE.TorusGeometry(0.18, 0.03, 8, 24);
    const ring = new THREE.Mesh(ringGeo, carbonMaterial);
    steerWheelGroup.add(ring);

    // Spoke center
    const spokeGeo = new THREE.BoxGeometry(0.3, 0.03, 0.03);
    const spoke = new THREE.Mesh(spokeGeo, alloyMaterial);
    steerWheelGroup.add(spoke);

    dashboardGroup.add(steerWheelGroup);
    steeringWheelMeshRef.current = steerWheelGroup;

    // Shifter gear knob
    const shifterGroup = new THREE.Group();
    shifterGroup.position.set(0.1, 0.05, -0.1);
    
    const stickGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.15, 8);
    const stick = new THREE.Mesh(stickGeo, alloyMaterial);
    shifterGroup.add(stick);

    const knobGeo = new THREE.SphereGeometry(0.035, 8, 8);
    const knob = new THREE.Mesh(knobGeo, carbonMaterial);
    knob.position.y = 0.08;
    shifterGroup.add(knob);

    dashboardGroup.add(shifterGroup);
    shifterMeshRef.current = shifterGroup;

    carGroup.add(dashboardGroup);

    scene.add(carGroup);
    carMeshRef.current = carGroup;
  };

  const buildEnvironment = (scene: THREE.Scene) => {
    // 1. Endless Ground Grass Mesh
    const groundGeo = new THREE.PlaneGeometry(3500, 3500);
    const groundMat = new THREE.MeshStandardMaterial({
      color: stats.weather === 'RAINY' ? 0x1d281a : 0x2d3f27, // wet dark grass in rainy
      roughness: stats.weather === 'RAINY' ? 0.95 : 0.8,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    // 2. Extrude Road along Spline track
    const splineCurve = new THREE.CatmullRomCurve3(TRACK_POINTS, true);
    
    // Create extruded road tube with wide horizontal flats
    const roadGeometry = new THREE.TubeGeometry(splineCurve, 200, 12, 12, false);
    
    // Let's make an advanced flat ribbons geometry or a custom track surface
    // To make it simple, standard, high performance, and visually flawless:
    // We can generate multiple quad sections forming a thick asphalt road
    const extrudeSettings = {
      steps: 400,
      bevelEnabled: false,
    };

    // Draw standard 2D road shape
    const roadShape = new THREE.Shape();
    const halfWidth = 14;
    roadShape.moveTo(-halfWidth, -0.05);
    roadShape.lineTo(halfWidth, -0.05);
    roadShape.lineTo(halfWidth, 0.05);
    roadShape.lineTo(-halfWidth, 0.05);
    roadShape.lineTo(-halfWidth, -0.05);

    const trackExtrusionGeo = new THREE.ExtrudeGeometry(roadShape, {
      steps: 300,
      extrudePath: splineCurve,
      bevelEnabled: false,
    });

    const asphaltMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e1e21, // asphalt gray
      roughness: stats.weather === 'RAINY' ? 0.2 : 0.75, // glossy reflective when wet!
      metalness: stats.weather === 'RAINY' ? 0.15 : 0.05,
    });

    const roadMesh = new THREE.Mesh(trackExtrusionGeo, asphaltMaterial);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Road curb line indicators (Red & White painted corners)
    const curbShape = new THREE.Shape();
    curbShape.moveTo(halfWidth, 0.05);
    curbShape.lineTo(halfWidth + 0.6, 0.2);
    curbShape.lineTo(halfWidth + 0.6, -0.05);
    curbShape.lineTo(halfWidth, -0.05);

    const curbExtrusionGeo = new THREE.ExtrudeGeometry(curbShape, {
      steps: 300,
      extrudePath: splineCurve,
      bevelEnabled: false,
    });

    const curbMaterial = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      roughness: 0.5,
    });

    const curbMeshR = new THREE.Mesh(curbExtrusionGeo, curbMaterial);
    curbMeshR.receiveShadow = true;
    scene.add(curbMeshR);

    const curbShapeL = new THREE.Shape();
    curbShapeL.moveTo(-halfWidth, 0.05);
    curbShapeL.lineTo(-halfWidth - 0.6, 0.2);
    curbShapeL.lineTo(-halfWidth - 0.6, -0.05);
    curbShapeL.lineTo(-halfWidth, -0.05);

    const curbExtrusionGeoL = new THREE.ExtrudeGeometry(curbShapeL, {
      steps: 300,
      extrudePath: splineCurve,
      bevelEnabled: false,
    });
    const curbMeshL = new THREE.Mesh(curbExtrusionGeoL, curbMaterial);
    curbMeshL.receiveShadow = true;
    scene.add(curbMeshL);

    // 3. Render glowing Checkpoints on the road
    obstacleMeshesRef.current = [];
    checkpointMeshesRef.current = [];

    const archRingGeo = new THREE.TorusGeometry(12, 0.4, 8, 32);
    archRingGeo.rotateY(Math.PI / 2);

    currentCheckpoints.current.forEach((cp, idx) => {
      const archGroup = new THREE.Group();
      archGroup.position.copy(cp.position);
      archGroup.rotation.y = cp.rotationY;

      // Frame arches
      const glowMat = new THREE.MeshBasicMaterial({
        color: idx === stats.checkpointIdx ? 0x00ff88 : 0xff3344,
        transparent: true,
        opacity: 0.5,
        wireframe: true,
      });

      const gateFrame = new THREE.Mesh(archRingGeo, glowMat);
      gateFrame.position.y = 8;
      archGroup.add(gateFrame);

      // Checkpoint banner tag
      const bannerGeo = new THREE.BoxGeometry(0.2, 1.5, 8);
      const bannerMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
      const banner = new THREE.Mesh(bannerGeo, bannerMat);
      banner.position.y = 12.5;
      archGroup.add(banner);

      scene.add(archGroup);
      
      // Store the main gate mesh to update its color dynamically
      (gateFrame as any).cpIndex = idx;
      checkpointMeshesRef.current.push(gateFrame);
    });

    // 4. Render Physical Obstacles
    obstacleList.current.forEach((obs) => {
      let mesh: THREE.Mesh;
      if (obs.type === 'cone') {
        const geo = new THREE.ConeGeometry(obs.radius, obs.height, 16);
        geo.translate(0, obs.height / 2, 0);
        const mat = new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.4 });
        mesh = new THREE.Mesh(geo, mat);
      } else if (obs.type === 'barrier') {
        const geo = new THREE.BoxGeometry(obs.radius * 2, obs.height, 0.6);
        geo.translate(0, obs.height / 2, 0);
        const mat = new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.6 });
        mesh = new THREE.Mesh(geo, mat);
      } else if (obs.type === 'container') {
        const geo = new THREE.BoxGeometry(obs.radius * 2, obs.height, 2.4);
        geo.translate(0, obs.height / 2, 0);
        const mat = new THREE.MeshStandardMaterial({ color: obs.color, roughness: 0.6, metalness: 0.4 });
        mesh = new THREE.Mesh(geo, mat);
      } else {
        // barrel
        const geo = new THREE.CylinderGeometry(obs.radius, obs.radius, obs.height, 16);
        geo.translate(0, obs.height / 2, 0);
        const mat = new THREE.MeshStandardMaterial({ color: obs.color, metalness: 0.6, roughness: 0.3 });
        mesh = new THREE.Mesh(geo, mat);
      }

      mesh.position.copy(obs.position);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      (mesh as any).obstacleId = obs.id;

      scene.add(mesh);
      obstacleMeshesRef.current.push(mesh);
    });
  };

  // --------------------------------------------------------
  // PHYSICS SIMULATION ENGINE (RUNS EVERY FRAME)
  // --------------------------------------------------------
  const updatePhysics = () => {
    const dt = Math.min(0.03, clockRef.current.getDelta());
    if (dt === 0) return;

    const currentState = carStateRef.current;

    // Track active user control keys
    const isW = keysPressed.current['w'] || keysPressed.current['ArrowUp'];
    const isS = keysPressed.current['s'] || keysPressed.current['ArrowDown'];
    const isA = keysPressed.current['a'] || keysPressed.current['ArrowLeft'];
    const isD = keysPressed.current['d'] || keysPressed.current['ArrowRight'];
    const isSpace = keysPressed.current[' '] || keysPressed.current['Spacebar'];
    const isClutch = keysPressed.current['Shift'] || keysPressed.current['shift']; // manual clutch override

    // 1. Retrieve weather modifiers
    const weatherMod = getWeatherModifier(statsRef.current.weather);

    // Compute velocity magnitudes first to enable speed-sensitive steering and RPM locking
    const currentHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), 0, Math.cos(carHeading.current));
    const rightHeadingVec = new THREE.Vector3(-Math.cos(carHeading.current), 0, Math.sin(carHeading.current));

    const forwardVelocity = carVel.current.dot(currentHeadingVec);
    const lateralVelocity = carVel.current.dot(rightHeadingVec);
    const absoluteSpeedKmh = Math.abs(forwardVelocity) * 3.6;

    // Set interactive variables
    const isClutchDown = statsRef.current.clutchInputActive ? isClutch : false;
    const isHandbrake = isSpace;

    // 2. Drive & Engine Powertrain Simulation
    let throttle = isW ? 1.0 : 0.0;
    let brakes = isS ? 1.0 : 0.0;

    // Limit throttle if damage is extreme
    if (currentState.damage > 80) {
      throttle *= 0.5; // engine power degraded
    }

    let isStalled = isStalledRef.current;
    let isEngineOn = isEngineOnRef.current;
    let currentRpm = carRpmRef.current;
    let currentGear = carGearRef.current;
    let isShuddering = false;

    // RPM calculations and Engine Stalling
    if (isEngineOn) {
      if (currentGear === 0 || isClutchDown) {
        // Disconnected clutch or neutral - RPM revs freely based on throttle load
        if (throttle > 0) {
          currentRpm = Math.min(REDLINE_RPM, currentRpm + (6800 * throttle * dt));
          // Rev limiter stutter cut-off at Redline (ign-cut bounce)
          if (currentRpm >= REDLINE_RPM - 150) {
            currentRpm = REDLINE_RPM - 400; // Bounce back
            carAudio.playCrash(0.08); // Fire pop sound on rev-limit
          }
        } else {
          // Slow down back to engine idle speed
          currentRpm = Math.max(IDLE_RPM, currentRpm - (4200 * dt));
        }
      } else {
        // Engaged Gear - RPM locked to current wheel velocity
        const gearRatio = GEAR_RATIOS[currentGear];
        // Calculate RPM strictly based on wheel rotations
        const wheelRpm = Math.abs(forwardVelocity) * Math.abs(gearRatio) * FINAL_DRIVE * 30;
        
        // Clutch Biting Point / Pulling Away simulation
        if (absoluteSpeedKmh < 6.0) {
          if (throttle > 0) {
            // Clutch slipping allows pulling away cleanly without instantly stalling
            currentRpm = Math.max(IDLE_RPM + 400, currentRpm + (3000 * throttle * dt));
            if (currentRpm > 3500) currentRpm = 3500; // Slip revs ceiling
          } else {
            // No throttle to slip - wheel drag brings down engine
            currentRpm = THREE.MathUtils.lerp(currentRpm, Math.max(250, wheelRpm), dt * 10);
          }
        } else {
          // Locked engine RPM to tires speed
          currentRpm = wheelRpm;
        }

        // Bouncing on the rev limiter in gear
        if (currentRpm >= REDLINE_RPM) {
          currentRpm = REDLINE_RPM - 250;
          carAudio.playCrash(0.12);
        }

        // Stalling Check & Shuddering Warning (Manual Transmission Realism)
        // If RPM drops below 850 RPM and we don't have clutch depressed:
        if (currentRpm < 850) {
          isShuddering = true;
          
          if (currentRpm < 450) {
            // Engine stalls due to extremely low RPM under load
            isEngineOn = false;
            isStalled = true;
            currentRpm = 0;
            carAudio.playCrash(0.35); // Stall clunk sound
            carVel.current.multiplyScalar(0.35); // Sudden physical lock jerk
          }
        }

        // Stall check when releasing the clutch too quickly at a stop
        // e.g., releasing Shift in gear without giving gas or letting speed catch up
        if (isEngineOn && absoluteSpeedKmh < 5.0 && !isClutchDown && currentRpm < 1300) {
          isEngineOn = false;
          isStalled = true;
          currentRpm = 0;
          carAudio.playCrash(0.38); // Clutch drop stall
          carVel.current.multiplyScalar(0.2); // Intense engine brake jerk
        }
      }
    } else {
      currentRpm = 0;
    }

    // Adjust steering input smoothly with speed-sensitive limits
    const steerSpeedFactor = Math.max(0.14, 1.0 - (absoluteSpeedKmh / 210));
    const maxSteerAngle = PHYSICS.MAX_STEER * steerSpeedFactor;

    let targetSteer = 0;
    if (isA) targetSteer = maxSteerAngle;
    if (isD) targetSteer = -maxSteerAngle;

    // Wobble steering based on car damage AND engine shuddering/choking vibration
    if (currentState.damage > 40 || isShuddering) {
      damageWobble.current += dt * 18;
      const severity = (currentState.damage > 40 ? (currentState.damage - 40) * 0.0035 : 0) + 
                       (isShuddering ? 0.035 * (1.0 - Math.max(300, currentRpm) / 850) : 0);
      targetSteer += Math.sin(damageWobble.current) * severity;
    }

    let currentSteer = currentState.steeringAngle;
    if (targetSteer > currentSteer) {
      currentSteer = Math.min(targetSteer, currentSteer + PHYSICS.STEER_SPEED * dt);
    } else if (targetSteer < currentSteer) {
      currentSteer = Math.max(targetSteer, currentSteer - PHYSICS.STEER_SPEED * dt);
    } else if (!isA && !isD) {
      // return back to straight center wheel
      if (currentSteer > 0) currentSteer = Math.max(0, currentSteer - PHYSICS.STEER_RETURN * dt);
      else if (currentSteer < 0) currentSteer = Math.min(0, currentSteer + PHYSICS.STEER_RETURN * dt);
    }

    // Forces calculations
    let engineForce = 0;
    if (isEngineOn && currentGear !== 0 && !isClutchDown) {
      const gearRatio = GEAR_RATIOS[currentGear];
      // Torque curve peaks at ~4500 RPM (sine bell curve)
      const rpmNormalized = currentRpm / REDLINE_RPM;
      const torqueFactor = Math.sin(rpmNormalized * Math.PI);
      let torque = PHYSICS.ENGINE_TORQUE * (0.35 + 0.65 * torqueFactor);
      
      // Torque drops significantly when choking below idle
      if (currentRpm < 850) {
        torque *= (currentRpm / 850);
      }
      
      // If we are on the edge of redline, cutoff power
      if (currentRpm >= REDLINE_RPM - 180) {
        torque = 0;
      }

      // Forward drive force
      engineForce = (throttle * torque * gearRatio * FINAL_DRIVE * 0.9) / 0.42;

      // Limit top speed capabilities depending on damages
      if (currentState.damage > 50) {
        engineForce *= (1.0 - (currentState.damage - 50) * 0.015);
      }
    }

    // Braking force
    let brakingForceTotal = brakes * PHYSICS.BRAKE_FORCE * weatherMod.brakeFactor;
    if (isHandbrake) {
      brakingForceTotal += PHYSICS.BRAKE_FORCE * 1.5; // heavy handbrake lockup
    }

    // Aerodynamic drags & resistances
    const speed = carVel.current.length();
    const dragForceMagnitude = PHYSICS.DRAG * speed * speed;
    const dragForce = carVel.current.clone().normalize().multiplyScalar(-dragForceMagnitude);

    const rollingResistance = carVel.current.clone().normalize().multiplyScalar(-PHYSICS.ROLLING_RESISTANCE);

    // Sum forces along heading vector
    const totalForwardForceVec = currentHeadingVec.clone().multiplyScalar(engineForce);
    
    // Apply brakes opposite to velocity heading
    let totalBrakingForceVec = new THREE.Vector3();
    if (speed > 0.1) {
      // Clamp braking force to not overshoot zero velocity
      const maxBrake = (speed / dt) * PHYSICS.MASS;
      brakingForceTotal = Math.min(brakingForceTotal, maxBrake);
      totalBrakingForceVec = carVel.current.clone().normalize().multiplyScalar(-brakingForceTotal);
    } else if (brakingForceTotal > 0) {
      carVel.current.set(0, 0, 0);
      brakingForceTotal = 0;
    }

    // 3. Lateral Grip friction & Drift mechanics
    const maxGrip = 9.2 * PHYSICS.GRAVITY * weatherMod.grip; // max lateral G grip
    
    // Handbrake locks rear wheels completely and initiates a slide drift
    const isRearWheelsLocked = isHandbrake && absoluteSpeedKmh > 10;
    const gripModifier = isRearWheelsLocked ? 0.22 : 1.0;
    const lateralGripFrictionLimit = maxGrip * gripModifier;

    // Drifting is triggered if lateral velocity slides past tires limits
    const isDrifting = Math.abs(lateralVelocity) > (lateralGripFrictionLimit * dt * 2.0) || isRearWheelsLocked;

    // Solve for lateral friction force restoring center track grip
    const requiredLateralAccel = -lateralVelocity / dt;
    
    // Apply grip limit
    const actualLateralAccel = Math.abs(requiredLateralAccel) > lateralGripFrictionLimit 
      ? Math.sign(requiredLateralAccel) * lateralGripFrictionLimit 
      : requiredLateralAccel;
      
    const lateralFrictionForceVec = rightHeadingVec.clone().multiplyScalar(actualLateralAccel * PHYSICS.MASS);

    // Cumulative net forces
    const netForceVec = new THREE.Vector3()
      .add(totalForwardForceVec)
      .add(totalBrakingForceVec)
      .add(dragForce)
      .add(rollingResistance)
      .add(lateralFrictionForceVec);

    // Frame integrated acceleration
    const accelVec = netForceVec.divideScalar(PHYSICS.MASS);
    carVel.current.addScaledVector(accelVec, dt);

    // Decay speeds if zero inputs
    if (!isW && !isS && carVel.current.length() < 0.15) {
      carVel.current.set(0, 0, 0);
    }

    // 4. Turning Yaw rate calculations
    // Steering turns the car Y-angle. Turn radius is governed by wheel-base (approx 2.6m)
    const wheelbase = 2.6;
    let turningRadius = wheelbase / Math.sin(Math.max(0.001, Math.abs(currentSteer)));
    let steeringDirection = currentSteer > 0 ? 1 : -1;

    let targetYawRate = 0;
    if (Math.abs(currentSteer) > 0.02 && carVel.current.length() > 0.5) {
      // Yaw velocity matches linear velocities
      targetYawRate = (forwardVelocity / wheelbase) * Math.sin(currentSteer);
    }

    // Yaw rates slides further if in a drift
    if (isDrifting && forwardVelocity > 2) {
      // Natural oversteer tendency during drift
      targetYawRate += (currentSteer * forwardVelocity * 0.015);
      // Dampen to prevent infinite spinning
      targetYawRate -= (lateralVelocity * 0.08); 
    }

    // Interpolate angular rate
    carYawRate.current = THREE.MathUtils.lerp(carYawRate.current, targetYawRate, dt * 10);
    carHeading.current += carYawRate.current * dt;

    // Integrate translations
    carPos.current.addScaledVector(carVel.current, dt);

    // Keep car locked at sea ground level
    carPos.current.y = 0.12;

    // 5. Solid Boundaries Track-Edges & Obstacles Collision check
    checkCollisions();

    // 6. Checkpoints collision & tracking progress
    checkCheckpoints();

    // Synchronize engine state and parameters inside physics refs
    isEngineOnRef.current = isEngineOn;
    isStalledRef.current = isStalled;
    carRpmRef.current = currentRpm;

    // 7. Update HUD State values in parent React component
    const kmhSpeed = Math.round(absoluteSpeedKmh);
    
    // Update local HUD parameters
    setCarState(prev => ({
      ...prev,
      isEngineOn,
      speedKmh: kmhSpeed,
      rpm: Math.round(currentRpm),
      clutchPressed: isClutchDown,
      handbrakeActive: isHandbrake,
      steeringAngle: currentSteer,
      isDrifting,
      isStalled,
    }));

    // Handle background synthesizer levels
    carAudio.updateEngine(currentRpm, throttle, isEngineOn, absoluteSpeedKmh);
    const slipSpeed = Math.abs(lateralVelocity);
    carAudio.updateScreech(isDrifting ? slipSpeed : 0);

    // Increment lap timing
    if (statsRef.current.isStarted && !statsRef.current.isFinished) {
      setStats(prev => ({
        ...prev,
        timer: prev.timer + dt,
      }));
    }

    // Start timer upon throttle press
    if (!statsRef.current.isStarted && isW) {
      setStats(prev => ({ ...prev, isStarted: true }));
    }
  };

  // Check physical barrier bounds and solid obstacle meshes
  const checkCollisions = () => {
    const carRadius = 1.9; // Bounding box approximate sphere
    const recoilFactor = -0.55; // Rebound elasticity

    obstacleList.current.forEach((obs) => {
      // Distance test
      const dist = carPos.current.distanceTo(obs.position);
      const minDist = carRadius + obs.radius;

      if (dist < minDist) {
        // Physical crash occurred!
        const normalVec = new THREE.Vector3().subVectors(carPos.current, obs.position).normalize();
        
        // Displace car out of obstacle
        const overlap = minDist - dist;
        carPos.current.addScaledVector(normalVec, overlap);

        // Crash relative speeds
        const relVel = carVel.current.clone();
        const normalSpeed = relVel.dot(normalVec);

        if (normalSpeed < 0) {
          // Play crash Audio synthesis relative to speed
          const intensity = Math.abs(normalSpeed) / 15;
          if (intensity > 0.08) {
            carAudio.playCrash(intensity);
            spawnSparksParticles(carPos.current, normalVec);

            // Structure damage impact calculation
            const damageCaused = Math.round(intensity * 40);
            setCarState(prev => {
              const nextDamage = Math.min(100, prev.damage + damageCaused);
              return { ...prev, damage: nextDamage };
            });
          }

          // Apply elastic velocity recoil rebound
          carVel.current.addScaledVector(normalVec, normalSpeed * recoilFactor);
          // Kick angular rotation to simulate spinning out!
          carYawRate.current += normalVec.x * 2.0;
        }
      }
    });

    // Check Track-Edges hard borders to prevent falling off the map
    // (Disabled by user request to allow free-roaming off-road)
    // const splineCurve = new THREE.CatmullRomCurve3(TRACK_POINTS, true);
    // const trackCenter = new THREE.Vector3();
    // const u = getNearestSplineParameter(carPos.current, splineCurve);
    // splineCurve.getPointAt(u, trackCenter);
    // const distToCenter = carPos.current.distanceTo(trackCenter);
    // const trackWidthLimit = 25.0; // Winding course limits
    // if (distToCenter > trackWidthLimit) {
    //   const normalToTrack = new THREE.Vector3().subVectors(trackCenter, carPos.current).normalize();
    //   const penetration = distToCenter - trackWidthLimit;
    //   carPos.current.addScaledVector(normalToTrack, -penetration);
    //   const normalSpeed = carVel.current.dot(normalToTrack);
    //   if (normalSpeed < 0) {
    //     carVel.current.addScaledVector(normalToTrack, normalSpeed * -0.4);
    //     if (Math.abs(normalSpeed) > 3) {
    //       carAudio.playCrash(Math.abs(normalSpeed) / 12);
    //       setCarState(prev => ({ ...prev, damage: Math.min(100, prev.damage + 2) }));
    //     }
    //   }
    // }
  };

  // Numerical optimizer to find nearest parameter on Spline curve
  const getNearestSplineParameter = (pos: THREE.Vector3, curve: THREE.CatmullRomCurve3) => {
    let bestU = 0;
    let minDist = Infinity;
    const samples = 150;
    const samplePt = new THREE.Vector3();

    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      curve.getPointAt(u, samplePt);
      const dist = pos.distanceTo(samplePt);
      if (dist < minDist) {
        minDist = dist;
        bestU = u;
      }
    }
    return bestU;
  };

  // Verify passing through checkpoints or completion gate
  const checkCheckpoints = () => {
    const activeIdx = statsRef.current.checkpointIdx;
    if (activeIdx >= currentCheckpoints.current.length) return;

    const activeCP = currentCheckpoints.current[activeIdx];
    const distToCP = carPos.current.distanceTo(activeCP.position);

    if (distToCP < activeCP.width / 2) {
      // Completed current checkpoint!
      const isFinal = activeIdx === currentCheckpoints.current.length - 1;

      if (isFinal) {
        // Complete Level!
        setStats(prev => {
          const currentBest = prev.bestTime;
          const finishedTime = prev.timer;
          const newBest = currentBest === null ? finishedTime : Math.min(currentBest, finishedTime);

          return {
            ...prev,
            checkpointIdx: activeIdx + 1,
            isFinished: true,
            bestTime: newBest,
          };
        });
      } else {
        // Trigger intermediate milestone checkpoint indicator
        setStats(prev => ({
          ...prev,
          checkpointIdx: activeIdx + 1,
        }));

        // Flash gate mesh visual green as visual feedback
        const targetGate = checkpointMeshesRef.current[activeIdx];
        if (targetGate) {
          const mat = targetGate.material as THREE.MeshBasicMaterial;
          mat.color.setHex(0x00ff88);
          mat.opacity = 0.9;
        }

        // play clunk chime
        carAudio.playGearShift();
      }
    }
  };

  // Spark burst generators on impact collisions
  const spawnSparksParticles = (position: THREE.Vector3, normal: THREE.Vector3) => {
    if (!sparkParticlesRef.current) return;
    const sparkCount = 35;
    const sparkGeo = new THREE.SphereGeometry(0.06, 4, 4);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true });

    for (let i = 0; i < sparkCount; i++) {
      const spark = new THREE.Mesh(sparkGeo, sparkMat.clone());
      spark.position.copy(position);
      
      // Random velocity vector scattering outwards along impact normals
      const vel = normal.clone().multiplyScalar(Math.random() * 8 + 3);
      vel.x += (Math.random() - 0.5) * 6;
      vel.y += Math.random() * 5 + 1;
      vel.z += (Math.random() - 0.5) * 6;

      (spark as any).velocity = vel;
      (spark as any).life = 1.0; // decays to 0

      sparkParticlesRef.current.add(spark);
    }
  };

  // --------------------------------------------------------
  // ANIMATION & VISUAL UPDATES (RUNS EVERY FRAME)
  // --------------------------------------------------------
  const updateVisuals = () => {
    const dt = 0.016; // default visual simulation timestep

    // 1. Move Car model mesh
    if (carMeshRef.current) {
      carMeshRef.current.position.copy(carPos.current);
      // Face car along current heading angle
      carMeshRef.current.rotation.set(0, carHeading.current, 0);
    }

    // 2. Animate wheel assemblies
    const relativeSpeed = carState.speedKmh / 3.6; // m/s
    const tireSpinAngleRate = (relativeSpeed / 0.42) * dt;

    if (wheelFLRef.current && wheelFRRef.current && wheelRLRef.current && wheelRRRef.current) {
      // Front wheel steer angles swivels left/right
      wheelFLRef.current.rotation.y = carState.steeringAngle;
      wheelFRRef.current.rotation.y = carState.steeringAngle;

      // Tire forward rolls spinning
      wheelFLRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelFRRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelRLRef.current.children[0].rotation.x += tireSpinAngleRate;
      wheelRRRef.current.children[0].rotation.x += tireSpinAngleRate;
    }

    // 3. Cockpit interiors visual animations
    if (steeringWheelMeshRef.current) {
      // steering wheel rotates based on steering angle
      steeringWheelMeshRef.current.rotation.z = carState.steeringAngle * 3.5;
    }

    if (shifterMeshRef.current) {
      // shift lever tilts slightly depending on gear selection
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

    // 4. Particles visual effects
    // Exhaust pipe emission soot smoke (always active if engine is running)
    if (carState.isEngineOn && smokeParticlesRef.current && carMeshRef.current) {
      const revVolume = carState.rpm / REDLINE_RPM;
      const rate = revVolume > 0.6 ? 2 : 1;

      for (let i = 0; i < rate; i++) {
        const pGeo = new THREE.SphereGeometry(0.1 + Math.random() * 0.1, 4, 4);
        const pMat = new THREE.MeshBasicMaterial({
          color: 0x999999,
          transparent: true,
          opacity: 0.35,
        });
        const p = new THREE.Mesh(pGeo, pMat);

        // Position exhaust pipes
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

    // Tire drift smoke visual effects during high slippage
    if (carState.isDrifting && smokeParticlesRef.current && carMeshRef.current) {
      for (let i = 0; i < 3; i++) {
        const pGeo = new THREE.SphereGeometry(0.18 + Math.random() * 0.18, 5, 5);
        const pMat = new THREE.MeshBasicMaterial({
          color: 0xdddddd,
          transparent: true,
          opacity: 0.28,
        });
        const p = new THREE.Mesh(pGeo, pMat);

        // Rear left & rear right tyres offset
        const wheelSide = Math.random() > 0.5 ? -0.95 : 0.95;
        const wheelOffset = new THREE.Vector3(wheelSide, 0.05, -1.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
        p.position.copy(carPos.current).add(wheelOffset);

        const driftDir = new THREE.Vector3((Math.random() - 0.5) * 1.5, Math.random() * 0.8 + 0.3, -Math.random() * 2)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);

        (p as any).velocity = driftDir;
        (p as any).life = 1.0;

        smokeParticlesRef.current.add(p);
      }

      // 5. Generate permanent Skidmarks on the road surface
      if (skidmarksGroupRef.current) {
        const markGeo = new THREE.BoxGeometry(0.32, 0.005, 0.5);
        const markMat = new THREE.MeshBasicMaterial({
          color: 0x050505,
          transparent: true,
          opacity: 0.45,
        });
        
        // Spawn tire prints behind rear wheels
        [-0.95, 0.95].forEach((wheelSide) => {
          const mark = new THREE.Mesh(markGeo, markMat);
          const offset = new THREE.Vector3(wheelSide, -0.05, -1.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current);
          mark.position.copy(carPos.current).add(offset);
          mark.rotation.y = carHeading.current;
          skidmarksGroupRef.current?.add(mark);
        });

        // Cap maximum skidmarks history to save memory and performance
        if (skidmarksGroupRef.current.children.length > 500) {
          skidmarksGroupRef.current.remove(skidmarksGroupRef.current.children[0]);
        }
      }
    }

    // Animate active Sparks/Soot drift decay inside groups
    if (smokeParticlesRef.current) {
      for (let i = smokeParticlesRef.current.children.length - 1; i >= 0; i--) {
        const p = smokeParticlesRef.current.children[i] as any;
        p.position.addScaledVector(p.velocity, dt);
        p.life -= dt * 1.5;
        p.scale.addScalar(dt * 0.9);
        p.material.opacity = p.life * 0.45;
        if (p.life <= 0) {
          smokeParticlesRef.current.remove(p);
        }
      }
    }

    if (sparkParticlesRef.current) {
      for (let i = sparkParticlesRef.current.children.length - 1; i >= 0; i--) {
        const s = sparkParticlesRef.current.children[i] as any;
        s.position.addScaledVector(s.velocity, dt);
        s.velocity.y -= PHYSICS.GRAVITY * dt; // gravity fall
        s.life -= dt * 2.2;
        s.material.opacity = s.life;
        if (s.life <= 0) {
          sparkParticlesRef.current.remove(s);
        }
      }
    }

    // 6. Rain System falls downwards
    if (rainSystemRef.current) {
      const geom = rainSystemRef.current.geometry;
      const positions = geom.attributes.position.array as Float32Array;
      const velocities = (rainSystemRef.current as any).velocities;

      for (let i = 1; i < positions.length; i += 3) {
        const velIdx = Math.floor(i / 3);
        positions[i] -= velocities[velIdx] * dt; // Rain falls down

        // Splashes on ground height
        if (positions[i] <= 0.05) {
          positions[i] = Math.random() * 60 + 20; // reset to clouds heights
        }
      }
      geom.attributes.position.needsUpdate = true;
    }

    // 7. Visual updates to headlight projections depending on ignition state
    headlightsRef.current.forEach((spot) => {
      spot.intensity = carState.isEngineOn ? (stats.weather === 'FOGGY' ? 35 : 18) : 0;
    });

    // Brake lights glow indicator when active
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

    // 8. Follow Camera System tracking car position
    updateCameraPosition();
  };

  // Tracking responsive camera system logic
  const updateCameraPosition = () => {
    if (!mainCameraRef.current || !carMeshRef.current) return;

    const currentCarPos = carPos.current;
    
    // Smooth trailing follow parameters based on speed
    const lookAtOffset = new THREE.Vector3(0, 0.4, 0);

    if (statsRef.current.cameraView === 'CHASE') {
      // Behind chase camera
      const trailDistance = 6.8 + (carStateRef.current.speedKmh * 0.015);
      const trailHeight = 1.95 + (carStateRef.current.speedKmh * 0.005);
      
      const cameraHeadingOffset = carHeading.current;
      
      // Calculate ideal target camera position in world space
      const idealCamPos = new THREE.Vector3(
        currentCarPos.x - Math.sin(cameraHeadingOffset) * trailDistance,
        currentCarPos.y + trailHeight,
        currentCarPos.z - Math.cos(cameraHeadingOffset) * trailDistance
      );

      // Smooth camera translation damping (elastic tracking)
      mainCameraRef.current.position.lerp(idealCamPos, 0.08);

      // Look slightly ahead of car
      const lookTarget = currentCarPos.clone().add(
        new THREE.Vector3(Math.sin(cameraHeadingOffset), 0.2, Math.cos(cameraHeadingOffset)).multiplyScalar(1.5)
      );
      
      // Smooth the look target as well to prevent violent whipping during drifts
      cameraLookTargetRef.current.lerp(lookTarget, 0.1);
      mainCameraRef.current.lookAt(cameraLookTargetRef.current);

    } else if (statsRef.current.cameraView === 'COCKPIT') {
      // Interior First Person view (centered near steer assembly wheel)
      const relativeCabinPos = new THREE.Vector3(-0.35, 0.72, 0.18); // Left-hand drive seat
      const absoluteCabinPos = relativeCabinPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current).add(currentCarPos);

      mainCameraRef.current.position.copy(absoluteCabinPos);

      // Look direction directly forward
      const forwardHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), -0.05, Math.cos(carHeading.current));
      const lookTarget = absoluteCabinPos.clone().add(forwardHeadingVec.multiplyScalar(10.0));
      mainCameraRef.current.lookAt(lookTarget);

    } else if (statsRef.current.cameraView === 'BUMPER') {
      // Low Bumper cam (high-speed feel!)
      const relativeBumperPos = new THREE.Vector3(0, 0.35, 2.15);
      const absoluteBumperPos = relativeBumperPos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), carHeading.current).add(currentCarPos);

      mainCameraRef.current.position.copy(absoluteBumperPos);

      const forwardHeadingVec = new THREE.Vector3(Math.sin(carHeading.current), 0.02, Math.cos(carHeading.current));
      const lookTarget = absoluteBumperPos.clone().add(forwardHeadingVec.multiplyScalar(20.0));
      mainCameraRef.current.lookAt(lookTarget);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none outline-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
