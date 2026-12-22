import * as THREE from 'three';
import {
  createMarbleTextures,
  createPlasterTexture,
  createBrushedGoldTexture,
  createWoodTexture,
  createFabricTexture,
  createRugTexture,
  createRoundRugTexture,
  createAtelierSignTexture,
} from './textures.js';

export function createMaterials() {
  const marbleTex = createMarbleTextures();
  const plasterTex = createPlasterTexture();
  const brushedGoldTex = createBrushedGoldTexture();
  const woodTex = createWoodTexture();
  const rugTex = createRugTexture();
  const roundRugTex = createRoundRugTexture();
  const signTex = createAtelierSignTexture();

  const fabricIvoryTex = createFabricTexture('#f4eee4');
  const fabricBlushTex = createFabricTexture('#dfb5ad');
  const fabricChampagneTex = createFabricTexture('#d9be8c');
  const fabricEmeraldTex = createFabricTexture('#2f5a50');
  const fabricNoirTex = createFabricTexture('#232022');
  const fabricRoseTex = createFabricTexture('#c07c86');

  const materials = {
    marbleFloor: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: marbleTex.map,
      roughnessMap: marbleTex.roughnessMap,
      roughness: 0.2,
      metalness: 0.06,
      envMapIntensity: 0.85,
    }),

    marblePlinth: new THREE.MeshStandardMaterial({
      color: 0xfbf7f1,
      map: marbleTex.map,
      roughnessMap: marbleTex.roughnessMap,
      roughness: 0.16,
      metalness: 0.08,
      envMapIntensity: 1.0,
    }),

    plasterWall: new THREE.MeshStandardMaterial({
      color: 0xf7f1e8,
      map: plasterTex,
      roughness: 0.88,
      metalness: 0.0,
      envMapIntensity: 0.3,
    }),

    trimPearl: new THREE.MeshStandardMaterial({
      color: 0xfbf7f0,
      roughness: 0.52,
      metalness: 0.04,
      envMapIntensity: 0.45,
    }),

    ceilingPearl: new THREE.MeshStandardMaterial({
      color: 0xf8f3eb,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.25,
    }),

    champagneGold: new THREE.MeshStandardMaterial({
      color: 0xe3c894,
      map: brushedGoldTex,
      roughness: 0.22,
      metalness: 0.92,
      envMapIntensity: 1.35,
    }),

    antiqueGold: new THREE.MeshStandardMaterial({
      color: 0xc8a463,
      roughness: 0.32,
      metalness: 0.88,
      envMapIntensity: 1.1,
    }),

    darkBronze: new THREE.MeshStandardMaterial({
      color: 0x4a3d31,
      roughness: 0.38,
      metalness: 0.72,
      envMapIntensity: 0.8,
    }),

    warmWood: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: woodTex,
      roughness: 0.46,
      metalness: 0.05,
      envMapIntensity: 0.5,
    }),

    rugRect: new THREE.MeshStandardMaterial({
      map: rugTex,
      roughness: 0.92,
      metalness: 0.0,
    }),

    rugRound: new THREE.MeshStandardMaterial({
      map: roundRugTex,
      roughness: 0.9,
      metalness: 0.0,
    }),

    atelierSign: new THREE.MeshStandardMaterial({
      map: signTex,
      roughness: 0.45,
      metalness: 0.15,
    }),

    sheerCurtain: new THREE.MeshPhysicalMaterial({
      color: 0xfdf8f0,
      roughness: 0.75,
      metalness: 0.0,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    }),

    windowGlow: new THREE.MeshBasicMaterial({
      color: 0xfff3dc,
    }),

    crystal: new THREE.MeshPhysicalMaterial({
      color: 0xfff9f0,
      roughness: 0.06,
      metalness: 0.1,
      transmission: 0.75,
      thickness: 0.35,
      ior: 1.52,
      envMapIntensity: 1.6,
    }),

    warmBulb: new THREE.MeshStandardMaterial({
      color: 0xfff3d4,
      emissive: 0xffd796,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    }),

    plinthGlow: new THREE.MeshStandardMaterial({
      color: 0xffe8be,
      emissive: 0xf4c472,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    }),

    mannequinLinen: new THREE.MeshStandardMaterial({
      color: 0xeae1d4,
      roughness: 0.82,
      metalness: 0.02,
    }),

    boucleCream: new THREE.MeshStandardMaterial({
      color: 0xf1e9dd,
      map: fabricIvoryTex,
      roughness: 0.92,
      metalness: 0.0,
    }),

    velvetBlush: new THREE.MeshStandardMaterial({
      color: 0xe5bbb2,
      map: fabricBlushTex,
      roughness: 0.62,
      metalness: 0.08,
    }),

    silkIvory: new THREE.MeshStandardMaterial({
      color: 0xfaf3e8,
      map: fabricIvoryTex,
      roughness: 0.3,
      metalness: 0.18,
      side: THREE.DoubleSide,
    }),

    satinChampagne: new THREE.MeshStandardMaterial({
      color: 0xe4c792,
      map: fabricChampagneTex,
      roughness: 0.24,
      metalness: 0.42,
      side: THREE.DoubleSide,
    }),

    emeraldSilk: new THREE.MeshStandardMaterial({
      color: 0x2f5f53,
      map: fabricEmeraldTex,
      roughness: 0.32,
      metalness: 0.22,
      side: THREE.DoubleSide,
    }),

    noirVelvet: new THREE.MeshStandardMaterial({
      color: 0x242024,
      map: fabricNoirTex,
      roughness: 0.68,
      metalness: 0.12,
      side: THREE.DoubleSide,
    }),

    dustyRose: new THREE.MeshStandardMaterial({
      color: 0xc27a84,
      map: fabricRoseTex,
      roughness: 0.4,
      metalness: 0.16,
      side: THREE.DoubleSide,
    }),

    // Hero couture gown material (customizable in Start Designing mode!)
    heroGown: new THREE.MeshPhysicalMaterial({
      color: 0xf6ebe1,
      roughness: 0.28,
      metalness: 0.22,
      sheen: 0.75,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color(0xffe7bd),
      side: THREE.DoubleSide,
    }),

    heroAccent: new THREE.MeshStandardMaterial({
      color: 0xe4c68e,
      roughness: 0.22,
      metalness: 0.88,
    }),

    ceramicCream: new THREE.MeshStandardMaterial({
      color: 0xf2eae0,
      roughness: 0.35,
      metalness: 0.05,
    }),
  };

  return materials;
}
