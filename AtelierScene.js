import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMaterials } from './materials.js';
import { buildArchitecture } from './architecture.js';
import { buildFurniture, buildConfigurableMannequin } from './furniture.js';

export const CAMERA_PRESETS = {
  menu: {
    pos: [5.4, 2.7, 6.2],
    target: [-1.1, 1.55, -0.5],
  },
  studio: {
    pos: [4.6, 2.45, 5.9],
    target: [0, 1.4, -0.4],
  },
  showcase: {
    pos: [2.45, 1.82, 3.25],
    target: [-0.25, 1.4, -0.3],
  },
  runway: {
    pos: [0.0, 2.05, 4.35],
    target: [0, 1.38, -0.3],
  },
  family: {
    pos: [-0.85, 2.25, 5.45],
    target: [-0.85, 1.25, -0.3],
  },
  designTable: {
    pos: [-3.5, 2.05, -0.95],
    target: [-5.85, 0.92, -3.25],
  },
  rack: {
    pos: [-2.6, 1.85, 2.85],
    target: [-6.1, 1.15, 1.35],
  },
  shelves: {
    pos: [-4.5, 2.15, -3.55],
    target: [-5.45, 2.05, -7.1],
  },
  mirror: {
    pos: [3.2, 1.72, -1.9],
    target: [8.86, 1.52, -3.85],
  },
};

export const LIGHTING_MOODS = {
  golden: {
    bg: 0xdfd3c2,
    fog: 0xdfd3c2,
    hemiSky: 0xfff5e6,
    hemiGround: 0x876f56,
    hemiInt: 0.42,
    envInt: 0.34,
    sunColor: 0xffd7a3,
    sunInt: 1.85,
    spotColor: 0xfff0d4,
    spotInt: 16,
    chandInt: 3.4,
    rimInt: 0.25,
    exposure: 0.94,
    windowColor: 0xfff0d2,
  },
  runway: {
    bg: 0x1b171f,
    fog: 0x1b171f,
    hemiSky: 0x7b7190,
    hemiGround: 0x2a2320,
    hemiInt: 0.16,
    envInt: 0.12,
    sunColor: 0xbba8e0,
    sunInt: 0.28,
    spotColor: 0xfff6e5,
    spotInt: 38,
    chandInt: 1.6,
    rimInt: 0.32,
    exposure: 0.88,
    windowColor: 0x453f52,
  },
  candle: {
    bg: 0x38281c,
    fog: 0x38281c,
    hemiSky: 0xffbc78,
    hemiGround: 0x2d1e14,
    hemiInt: 0.22,
    envInt: 0.16,
    sunColor: 0xff9f52,
    sunInt: 0.65,
    spotColor: 0xffcf91,
    spotInt: 24,
    chandInt: 7.2,
    rimInt: 0.12,
    exposure: 0.88,
    windowColor: 0x8a5e3c,
  },
};

export class AtelierScene {
  constructor(container, { onInteract, onHoverChange } = {}) {
    this.container = container;
    this.onInteract = onInteract || (() => {});
    this.onHoverChange = onHoverChange || (() => {});

    this.autoRotate = true;
    this.turntableSpin = true;
    this.runwayActive = false;
    this.currentPreset = 'menu';
    this.isTransitioning = false;
    this.transitionStart = 0;
    this.transitionDuration = 950;
    this.fromPos = new THREE.Vector3();
    this.toPos = new THREE.Vector3();
    this.fromTarget = new THREE.Vector3();
    this.toTarget = new THREE.Vector3();

    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };
    this.raycaster = new THREE.Raycaster();
    this.hoveredLabel = null;

    this._initRenderer();
    this._initScene();
    this._initLights();
    this._initControls();
    this._bindEvents();

    this.setLightingMood('golden');
    this.lastTime = performance.now();
    this.elapsed = 0;
    this.rafId = requestAnimationFrame(this._animate);
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xede5da);
    this.scene.fog = new THREE.Fog(0xede5da, 13, 30);

    // Real studio IBL reflections for marble, champagne gold & crystal
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    this.camera.position.set(...CAMERA_PRESETS.menu.pos);

    this.materials = createMaterials();
    this.architecture = buildArchitecture(this.materials);
    this.furniture = buildFurniture(this.materials);

    this.scene.add(this.architecture);
    this.scene.add(this.furniture.group);
  }

  _initLights() {
    this.hemiLight = new THREE.HemisphereLight(0xfff8ee, 0x9b866e, 0.95);
    this.scene.add(this.hemiLight);

    // Golden-hour directional sun streaming through the left French windows
    this.sunLight = new THREE.DirectionalLight(0xffe4be, 2.3);
    this.sunLight.position.set(-10, 7.2, 2.8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 26;
    this.sunLight.shadow.camera.left = -10;
    this.sunLight.shadow.camera.right = 10;
    this.sunLight.shadow.camera.top = 9;
    this.sunLight.shadow.camera.bottom = -9;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);

    // Hero dramatic spotlight focusing on the central fashion showcase platform
    this.heroSpot = new THREE.SpotLight(0xfff3de, 14, 15, Math.PI / 5.2, 0.55, 1.4);
    this.heroSpot.position.set(0.8, 5.8, 1.5);
    this.heroSpot.target.position.set(0, 1.2, -0.3);
    this.scene.add(this.heroSpot, this.heroSpot.target);

    // Warm chandelier glow lights
    this.chandLights = [
      new THREE.PointLight(0xffdfb0, 5.5, 11, 1.6),
      new THREE.PointLight(0xffdfb0, 3.6, 8, 1.6),
      new THREE.PointLight(0xffdfb0, 3.6, 8, 1.6),
    ];
    this.chandLights[0].position.set(0, 4.4, -0.3);
    this.chandLights[1].position.set(-5.2, 4.7, 0.1);
    this.chandLights[2].position.set(5.2, 4.7, 0.1);
    this.scene.add(...this.chandLights);

    // Subtle cool pearl rim fill from the right side mirrors
    this.rimLight = new THREE.DirectionalLight(0xf2ede8, 0.55);
    this.rimLight.position.set(9, 4.5, -2);
    this.scene.add(this.rimLight);
  }

  _initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.9;
    this.controls.maxDistance = 10.2;
    this.controls.minPolarAngle = 0.35;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05;
    this.controls.target.set(...CAMERA_PRESETS.menu.target);
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.isTransitioning = false;
    });
  }

  _bindEvents() {
    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    this._onPointerMove = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.furniture.group.children, true);
      const found = hits.find((h) => h.object.userData?.interactiveId);

      const newLabel = found ? found.object.userData.label : null;
      if (newLabel !== this.hoveredLabel) {
        this.hoveredLabel = newLabel;
        this.renderer.domElement.style.cursor = newLabel ? 'pointer' : 'grab';
        this.onHoverChange(newLabel, e.clientX, e.clientY);
      } else if (newLabel) {
        this.onHoverChange(newLabel, e.clientX, e.clientY);
      }
    };

    this._onPointerDown = (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    this._onPointerUp = (e) => {
      const dist = Math.hypot(
        e.clientX - this.pointerDownPos.x,
        e.clientY - this.pointerDownPos.y
      );
      if (dist > 6) return; // Ignore orbit drag

      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.furniture.group.children, true);
      const found = hits.find((h) => h.object.userData?.interactiveId);

      if (found) {
        const { interactiveId, label, cameraPreset } = found.object.userData;
        if (cameraPreset) {
          this.goToPreset(cameraPreset);
        }
        this.onInteract({ id: interactiveId, label, cameraPreset });
      }
    };

    window.addEventListener('resize', this._onResize);
    this.renderer.domElement.addEventListener('pointermove', this._onPointerMove);
    this.renderer.domElement.addEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.addEventListener('pointerup', this._onPointerUp);
  }

  goToPreset(name, instant = false) {
    const preset = CAMERA_PRESETS[name];
    if (!preset) return;
    this.currentPreset = name;

    if (instant) {
      this.camera.position.set(...preset.pos);
      this.controls.target.set(...preset.target);
      this.controls.update();
      this.isTransitioning = false;
      return;
    }

    this.fromPos.copy(this.camera.position);
    this.toPos.set(...preset.pos);
    this.fromTarget.copy(this.controls.target);
    this.toTarget.set(...preset.target);
    this.transitionStart = performance.now();
    this.isTransitioning = true;
  }

  setAutoRotate(enabled) {
    this.autoRotate = enabled;
  }

  setLightingMood(moodKey) {
    const m = LIGHTING_MOODS[moodKey] || LIGHTING_MOODS.golden;
    this.scene.background.setHex(m.bg);
    this.scene.fog.color.setHex(m.fog);
    this.scene.environmentIntensity = m.envInt;
    this.hemiLight.color.setHex(m.hemiSky);
    this.hemiLight.groundColor.setHex(m.hemiGround);
    this.hemiLight.intensity = m.hemiInt;
    this.sunLight.color.setHex(m.sunColor);
    this.sunLight.intensity = m.sunInt;
    this.heroSpot.color.setHex(m.spotColor);
    this.heroSpot.intensity = m.spotInt;
    this.chandLights[0].intensity = m.chandInt;
    this.chandLights[1].intensity = m.chandInt * 0.65;
    this.chandLights[2].intensity = m.chandInt * 0.65;
    this.rimLight.intensity = m.rimInt;
    this.renderer.toneMappingExposure = m.exposure;
    this.materials.windowGlow.color.setHex(m.windowColor);
  }

  setGownColor(hex) {
    this.materials.heroGown.color.set(hex);
  }

  setAccentColor(hex) {
    this.materials.heroAccent.color.set(hex);
  }

  setFabricFinish(finish) {
    const mat = this.materials.heroGown;
    if (finish === 'silk') {
      mat.roughness = 0.28;
      mat.metalness = 0.22;
      mat.sheen = 0.85;
      mat.sheenRoughness = 0.35;
    } else if (finish === 'velvet') {
      mat.roughness = 0.72;
      mat.metalness = 0.06;
      mat.sheen = 1.0;
      mat.sheenRoughness = 0.55;
    } else if (finish === 'metallic') {
      mat.roughness = 0.16;
      mat.metalness = 0.88;
      mat.sheen = 0.4;
      mat.sheenRoughness = 0.25;
    } else {
      // Matte couture crepe
      mat.roughness = 0.62;
      mat.metalness = 0.02;
      mat.sheen = 0.2;
      mat.sheenRoughness = 0.7;
    }
    mat.needsUpdate = true;
  }

  _clearMount(mount) {
    if (!mount) return;
    while (mount.children.length > 0) {
      const child = mount.children[0];
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material !== this.materials.champagneGold && obj.material !== this.materials.mannequinLinen && obj.material !== this.materials.crystal) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      mount.remove(child);
    }
  }

  _tagShowcaseInteractive(root) {
    root.traverse((child) => {
      child.userData.interactiveId = 'showcase';
      child.userData.label = 'Centerpiece Couture Look';
      child.userData.cameraPreset = 'showcase';
    });
  }

  updateHeroLook(spec) {
    this._clearMount(this.furniture.heroMount);
    this._clearMount(this.furniture.sideMountLeft);
    this._clearMount(this.furniture.sideMountRight);
    this.furniture.heroMount.position.set(0, 0, 0);

    const m = buildConfigurableMannequin(spec, this.materials);
    this._tagShowcaseInteractive(m);
    this.furniture.heroMount.add(m);
  }

  showFamilyTrio(trioSpecs, activeIndex = -1) {
    this._clearMount(this.furniture.heroMount);
    this._clearMount(this.furniture.sideMountLeft);
    this._clearMount(this.furniture.sideMountRight);

    if (!Array.isArray(trioSpecs) || trioSpecs.length === 0) return;

    // Order left -> center -> right cleanly so all 3 are clearly visible together:
    // index 0 = Adult 1 (center-left), index 1 = Adult 2 (left/center), index 2 = Child (front-right)
    if (trioSpecs[0]) {
      const m1 = buildConfigurableMannequin(trioSpecs[0], this.materials, {
        isHighlighted: activeIndex === 0,
      });
      this._tagShowcaseInteractive(m1);
      this.furniture.heroMount.position.set(-0.08, 0, 0.14);
      this.furniture.heroMount.add(m1);
    }

    if (trioSpecs[1]) {
      const m2 = buildConfigurableMannequin(trioSpecs[1], this.materials, {
        isHighlighted: activeIndex === 1,
      });
      this.furniture.sideMountLeft.position.set(-0.92, 0, -0.18);
      this.furniture.sideMountLeft.add(m2);
    }

    if (trioSpecs[2]) {
      const m3 = buildConfigurableMannequin(trioSpecs[2], this.materials, {
        isHighlighted: activeIndex === 2,
      });
      this.furniture.sideMountRight.position.set(0.84, 0, 0.02);
      this.furniture.sideMountRight.add(m3);
    }
  }

  showBattleDuel(playerSpec, rivalSpec) {
    this._clearMount(this.furniture.heroMount);
    this._clearMount(this.furniture.sideMountLeft);
    this._clearMount(this.furniture.sideMountRight);

    const playerModel = buildConfigurableMannequin(playerSpec, this.materials);
    this.furniture.heroMount.position.set(-0.56, 0, 0.1);
    this._tagShowcaseInteractive(playerModel);
    this.furniture.heroMount.add(playerModel);

    if (rivalSpec) {
      const rivalModel = buildConfigurableMannequin(rivalSpec, this.materials);
      this.furniture.sideMountRight.position.set(0.62, 0, -0.05);
      this.furniture.sideMountRight.add(rivalModel);
    }
  }

  setRunwayActive(active) {
    this.runwayActive = active;
  }

  setPlinthGlow(hex) {
    this.materials.plinthGlow.emissive.set(hex);
    this.materials.plinthGlow.color.set(hex);
  }

  _animate = (now) => {
    this.rafId = requestAnimationFrame(this._animate);
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.elapsed += dt;

    // Gentle centerpiece mannequin turntable spin (faster during cinematic runway!)
    if (this.turntableSpin && this.furniture.turntable) {
      this.furniture.turntable.rotation.y += dt * (this.runwayActive ? 0.58 : 0.24);
    }

    // Subtle pulsing plinth glow during runway showcase
    if (this.materials.plinthGlow) {
      this.materials.plinthGlow.emissiveIntensity = this.runwayActive
        ? 1.85 + Math.sin(this.elapsed * 3.2) * 0.55
        : 1.4;
    }

    // Subtle floating golden dust drift
    if (this.furniture.dust) {
      this.furniture.dust.rotation.y = this.elapsed * (this.runwayActive ? 0.045 : 0.018);
      this.furniture.dust.position.y = Math.sin(this.elapsed * 0.4) * 0.08;
    }

    // Smooth camera preset easing
    if (this.isTransitioning) {
      const t = Math.min((now - this.transitionStart) / this.transitionDuration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.fromPos, this.toPos, ease);
      this.controls.target.lerpVectors(this.fromTarget, this.toTarget, ease);
      if (t >= 1) this.isTransitioning = false;
    } else if (this.runwayActive && this.currentPreset === 'runway') {
      // Sweeping cinematic runway camera arc!
      const orbitA = Math.sin(this.elapsed * 0.34) * 0.72;
      this.camera.position.x = Math.sin(orbitA) * 4.15;
      this.camera.position.z = -0.3 + Math.cos(orbitA) * 4.15;
      this.camera.position.y = 1.92 + Math.sin(this.elapsed * 0.55) * 0.14;
      this.controls.target.set(0, 1.38, -0.3);
    } else if (this.autoRotate && this.currentPreset === 'menu') {
      // Gentle living breathing sway around the atelier on the main menu
      const sway = Math.sin(this.elapsed * 0.22) * 0.75;
      this.camera.position.x = CAMERA_PRESETS.menu.pos[0] + sway;
      this.camera.position.y = CAMERA_PRESETS.menu.pos[1] + Math.sin(this.elapsed * 0.35) * 0.12;
      this.controls.target.set(...CAMERA_PRESETS.menu.target);
    }

    // Keep camera neatly inside the salon walls
    this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, -8.35, 8.35);
    this.camera.position.z = THREE.MathUtils.clamp(this.camera.position.z, -6.75, 6.95);
    this.camera.position.y = THREE.MathUtils.clamp(this.camera.position.y, 0.85, 5.75);

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    this.renderer.domElement.removeEventListener('pointermove', this._onPointerMove);
    this.renderer.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this._onPointerUp);
    this.controls.dispose();
    if (this.envRT) this.envRT.dispose();
    this.renderer.dispose();
  }
}
