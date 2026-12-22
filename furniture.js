import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { createFashionSketchTexture } from './textures.js';
import { createPatternTexture, CATEGORIES, OUTFITS_BY_CATEGORY } from '../game/data.js';

function tagInteractive(obj, id, label, cameraPreset) {
  obj.traverse((child) => {
    child.userData.interactiveId = id;
    child.userData.label = label;
    child.userData.cameraPreset = cameraPreset;
  });
}

/**
 * Sculpted couture mannequin with draped gown silhouette.
 */
function createMannequin({
  gownMat,
  accentMat,
  standMat,
  linenMat,
  style = 'ballgown',
  scale = 1,
}) {
  const group = new THREE.Group();

  // Weighted base & slender pole
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.045, 32), standMat);
  base.position.y = 0.0225;
  base.castShadow = true;
  base.receiveShadow = true;

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.016, 10, 32), accentMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.048;

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.92, 16), standMat);
  pole.position.y = 0.48;
  pole.castShadow = true;

  // Sculpted upper torso (linen couture dress form)
  const torsoPts = [
    new THREE.Vector2(0.08, 0.94),
    new THREE.Vector2(0.16, 1.02),
    new THREE.Vector2(0.12, 1.15),
    new THREE.Vector2(0.19, 1.32),
    new THREE.Vector2(0.16, 1.44),
    new THREE.Vector2(0.055, 1.49),
    new THREE.Vector2(0.05, 1.56),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 32), linenMat);
  torso.castShadow = true;
  torso.receiveShadow = true;

  // Gold neck finial cap
  const neckCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 16), accentMat);
  neckCap.position.y = 1.58;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.075, 16), accentMat);
  finialTip.position.y = 1.66;

  // Bodice wrap cleanly outside torsoPts at every height (zero z-fighting)
  const bodicePts = [
    new THREE.Vector2(0.132, 1.12),
    new THREE.Vector2(0.152, 1.18),
    new THREE.Vector2(0.184, 1.24),
    new THREE.Vector2(0.208, 1.31),
    new THREE.Vector2(0.206, 1.36),
    new THREE.Vector2(0.182, 1.415),
    new THREE.Vector2(0.162, 1.435),
  ];
  const bodice = new THREE.Mesh(new THREE.LatheGeometry(bodicePts, 40), gownMat);
  bodice.castShadow = true;
  bodice.receiveShadow = true;

  // Couture waist belt hugging the waist cleanly
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.02, 12, 40), accentMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.135;

  // Sculpted sweetheart neckline gold trim band
  const necklineTrim = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.011, 12, 36), accentMat);
  necklineTrim.rotation.x = Math.PI / 2;
  necklineTrim.position.y = 1.422;

  // Small couture gold bow/brooch centered at the waist belt
  const brooch = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), accentMat);
  brooch.scale.set(1.2, 0.9, 0.7);
  brooch.position.set(0, 1.135, 0.152);

  // Skirt geometry by couture silhouette
  let skirtPts;
  if (style === 'ballgown') {
    skirtPts = [
      new THREE.Vector2(0.58, 0.06),
      new THREE.Vector2(0.53, 0.28),
      new THREE.Vector2(0.45, 0.56),
      new THREE.Vector2(0.35, 0.8),
      new THREE.Vector2(0.24, 0.98),
      new THREE.Vector2(0.13, 1.135),
    ];
  } else if (style === 'mermaid') {
    skirtPts = [
      new THREE.Vector2(0.46, 0.06),
      new THREE.Vector2(0.28, 0.26),
      new THREE.Vector2(0.19, 0.48),
      new THREE.Vector2(0.21, 0.72),
      new THREE.Vector2(0.23, 0.92),
      new THREE.Vector2(0.13, 1.135),
    ];
  } else {
    // Draped column couture
    skirtPts = [
      new THREE.Vector2(0.29, 0.06),
      new THREE.Vector2(0.25, 0.35),
      new THREE.Vector2(0.22, 0.65),
      new THREE.Vector2(0.22, 0.92),
      new THREE.Vector2(0.13, 1.135),
    ];
  }

  const skirtGeo = new THREE.LatheGeometry(skirtPts, 48);
  // Add soft organic pleating waves to the skirt vertices
  const pos = skirtGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.05 && y < 1.08) {
      const angle = Math.atan2(z, x);
      const waveAmp = style === 'ballgown' ? 0.032 : 0.015;
      const heightFactor = Math.max(0, 1 - y / 1.12);
      const fold = 1 + Math.sin(angle * 10) * waveAmp * heightFactor;
      pos.setX(i, x * fold);
      pos.setZ(i, z * fold);
    }
  }
  skirtGeo.computeVertexNormals();

  const skirt = new THREE.Mesh(skirtGeo, gownMat);
  skirt.castShadow = true;
  skirt.receiveShadow = true;

  group.add(base, baseRing, pole, torso, neckCap, finialTip, bodice, belt, necklineTrim, brooch, skirt);
  group.scale.setScalar(scale);

  return group;
}

/**
 * Configurable 3D mannequin supporting Women, Men, Boys, Girls, Children,
 * 17 distinct tailored 3D silhouettes, 12 PBR fabrics, 10 pattern textures & 14 3D accessories.
 */
export function buildConfigurableMannequin(spec, materials, { isHighlighted = false } = {}) {
  const {
    category = 'women',
    outfit = 'ballgown',
    gownColor = '#e4b7ae',
    accentColor = '#e4c68e',
    finish = 'silk',
    pattern = 'solid',
    accessories = [],
  } = spec || {};

  const catMeta = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
  const isMasculine = category === 'men' || category === 'boys';
  const isChild = category === 'children';
  const outfitList = OUTFITS_BY_CATEGORY[category] || OUTFITS_BY_CATEGORY.women;
  const outfitMeta = outfitList.find((o) => o.id === outfit) || outfitList[0];
  const silhouette = outfitMeta?.silhouette || 'ballgown';

  // Live procedural pattern + fabric micro-texture
  const patternTex = createPatternTexture(pattern, gownColor, accentColor, finish);
  const finishMap = {
    silk: { roughness: 0.28, metalness: 0.16, sheen: 0.9, sheenRoughness: 0.35, opacity: 1 },
    satin: { roughness: 0.17, metalness: 0.26, sheen: 1.0, sheenRoughness: 0.24, opacity: 1 },
    velvet: { roughness: 0.78, metalness: 0.04, sheen: 1.0, sheenRoughness: 0.58, opacity: 1 },
    denim: { roughness: 0.84, metalness: 0.02, sheen: 0.15, sheenRoughness: 0.85, opacity: 1 },
    cotton: { roughness: 0.88, metalness: 0.0, sheen: 0.08, sheenRoughness: 0.9, opacity: 1 },
    chiffon: { roughness: 0.42, metalness: 0.05, sheen: 0.65, sheenRoughness: 0.45, opacity: 0.88 },
    organza: { roughness: 0.3, metalness: 0.12, sheen: 0.8, sheenRoughness: 0.3, opacity: 0.84 },
    linen: { roughness: 0.9, metalness: 0.0, sheen: 0.05, sheenRoughness: 0.95, opacity: 1 },
    lace: { roughness: 0.52, metalness: 0.1, sheen: 0.55, sheenRoughness: 0.48, opacity: 0.95 },
    wool: { roughness: 0.94, metalness: 0.0, sheen: 0.25, sheenRoughness: 0.85, opacity: 1 },
    sequins: { roughness: 0.14, metalness: 0.88, sheen: 0.6, sheenRoughness: 0.2, opacity: 1 },
    brocade: { roughness: 0.32, metalness: 0.48, sheen: 0.85, sheenRoughness: 0.32, opacity: 1 },
  };
  const fp = finishMap[finish] || finishMap.silk;

  const gownMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: patternTex,
    roughness: fp.roughness,
    metalness: fp.metalness,
    sheen: fp.sheen,
    sheenRoughness: fp.sheenRoughness,
    sheenColor: new THREE.Color(accentColor),
    transparent: fp.opacity < 1,
    opacity: fp.opacity,
    side: THREE.DoubleSide,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor),
    roughness: 0.22,
    metalness: 0.84,
  });

  const trouserMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(gownColor).multiplyScalar(0.68),
    roughness: Math.max(0.45, fp.roughness),
    metalness: fp.metalness * 0.4,
  });

  const contrastTopMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#fbf7f0'),
    roughness: 0.5,
    metalness: 0.05,
    sheen: 0.4,
    side: THREE.DoubleSide,
  });

  const group = new THREE.Group();

  // Weighted base & pole
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.045, 32),
    materials.champagneGold
  );
  base.position.y = 0.0225;
  base.castShadow = true;
  base.receiveShadow = true;

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(isHighlighted ? 0.33 : 0.22, isHighlighted ? 0.024 : 0.015, 10, 36),
    isHighlighted
      ? new THREE.MeshStandardMaterial({
          color: 0xffe4a8,
          emissive: 0xf4b956,
          emissiveIntensity: 2.0,
          roughness: 0.2,
        })
      : accentMat
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.048;

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.025, 0.92, 16),
    materials.champagneGold
  );
  pole.position.y = 0.48;
  pole.castShadow = true;

  // Sculpted mannequin torso
  const torsoPts = isMasculine
    ? [
        new THREE.Vector2(0.09, 0.94),
        new THREE.Vector2(0.165, 1.02),
        new THREE.Vector2(0.16, 1.16),
        new THREE.Vector2(0.22, 1.38),
        new THREE.Vector2(0.205, 1.48),
        new THREE.Vector2(0.065, 1.52),
        new THREE.Vector2(0.058, 1.58),
      ]
    : isChild
      ? [
          new THREE.Vector2(0.09, 0.94),
          new THREE.Vector2(0.145, 1.04),
          new THREE.Vector2(0.14, 1.22),
          new THREE.Vector2(0.165, 1.38),
          new THREE.Vector2(0.145, 1.46),
          new THREE.Vector2(0.055, 1.5),
          new THREE.Vector2(0.05, 1.55),
        ]
      : [
          new THREE.Vector2(0.08, 0.94),
          new THREE.Vector2(0.16, 1.02),
          new THREE.Vector2(0.12, 1.15),
          new THREE.Vector2(0.19, 1.32),
          new THREE.Vector2(0.16, 1.44),
          new THREE.Vector2(0.055, 1.49),
          new THREE.Vector2(0.05, 1.56),
        ];

  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 32), materials.mannequinLinen);
  torso.castShadow = true;
  torso.receiveShadow = true;

  const neckCap = new THREE.Mesh(new THREE.SphereGeometry(0.058, 20, 16), accentMat);
  neckCap.position.y = 1.59;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.072, 16), accentMat);
  finialTip.position.y = 1.665;

  const headCenterY = 1.63;
  group.add(base, baseRing, pole, torso, neckCap, finialTip);

  const chestR = isMasculine ? 0.238 : isChild ? 0.188 : 0.21;
  const addSleeves = (len = 0.52, mat = gownMat, rTop = 0.056, rBot = 0.044) => {
    for (const side of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(rTop + 0.004, 16, 12), mat);
      cap.position.set(side * (chestR - 0.005), 1.44, 0);
      cap.castShadow = true;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 16), mat);
      sleeve.position.set(side * (chestR + 0.028), 1.44 - len / 2, 0);
      sleeve.rotation.z = side * 0.12;
      sleeve.castShadow = true;
      group.add(cap, sleeve);
    }
  };

  const addTrousers = (mat = trouserMat) => {
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.92, 20), mat);
      leg.position.set(side * 0.085, 0.5, 0);
      leg.castShadow = true;
      group.add(leg);
    }
  };

  const addLowerLegs = () => {
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.054, 0.042, 0.44, 16),
        materials.mannequinLinen
      );
      leg.position.set(side * 0.075, 0.26, 0);
      group.add(leg);
    }
  };

  // ---- Distinct 3D Outfit Silhouettes ----
  const isTrouserSilhouette = [
    'tuxedo',
    'suitMen',
    'suitWomen',
    'blazerMen',
    'shirt',
    'tshirt',
    'vestSet',
    'sherwani',
    'winterCoat',
    'schoolBoy',
    'romper',
  ].includes(silhouette);

  if (isTrouserSilhouette) {
    const waistR = isMasculine ? 0.175 : 0.148;
    const isShortSleeve = silhouette === 'tshirt' || silhouette === 'romper';
    const isLongCoat = silhouette === 'winterCoat' || silhouette === 'sherwani';
    const topMat = silhouette === 'vestSet' || silhouette === 'schoolBoy' ? contrastTopMat : gownMat;

    const jacketLen = isLongCoat ? 0.72 : silhouette === 'romper' ? 0.56 : 0.45;
    const jacketPts = [
      new THREE.Vector2(waistR + (isLongCoat ? 0.055 : 0.028), 1.44 - jacketLen),
      new THREE.Vector2(waistR + 0.015, 1.14),
      new THREE.Vector2(chestR, 1.36),
      new THREE.Vector2(chestR - 0.025, 1.47),
      new THREE.Vector2(0.08, 1.505),
    ];
    const topMesh = new THREE.Mesh(new THREE.LatheGeometry(jacketPts, 36), gownMat);
    topMesh.castShadow = true;
    topMesh.receiveShadow = true;
    group.add(topMesh);

    // Collar / lapels
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.084, 0.018, 10, 28), accentMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.505;
    group.add(collar);

    // Winter coat plush fur collar
    if (silhouette === 'winterCoat') {
      const fur = new THREE.Mesh(
        new THREE.TorusGeometry(0.115, 0.036, 12, 28),
        materials.boucleCream
      );
      fur.rotation.x = Math.PI / 2;
      fur.position.y = 1.5;
      group.add(fur);
    }

    // Gold/accent buttons
    const btnCount = isLongCoat ? 5 : silhouette === 'tshirt' ? 0 : 3;
    for (let i = 0; i < btnCount; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), accentMat);
      btn.position.set(0, 1.4 - i * 0.085, chestR - 0.008);
      group.add(btn);
    }

    // White shirt front peek for formal suit/tuxedo/school blazer
    if (['tuxedo', 'suitMen', 'suitWomen', 'blazerMen', 'schoolBoy'].includes(silhouette)) {
      const placket = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.28, 0.025), contrastTopMat);
      placket.position.set(0, 1.36, chestR - 0.015);
      group.add(placket);
    }

    // Vest band accent
    if (silhouette === 'vestSet') {
      const vestTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.02), accentMat);
      vestTrim.position.set(0, 1.15, waistR + 0.012);
      group.add(vestTrim);
    }

    addTrousers(silhouette === 'shirt' || silhouette === 'tshirt' ? trouserMat : gownMat);
    addSleeves(isShortSleeve ? 0.22 : 0.54, silhouette === 'vestSet' ? topMat : gownMat);
  } else {
    // Dress / Gown / Skirt & Modest Top / Traditional Anarkali / School Girl
    const bodiceMat = silhouette === 'skirtTop' || silhouette === 'schoolGirl' ? contrastTopMat : gownMat;
    const bodicePts = isChild
      ? [
          new THREE.Vector2(0.155, 1.12),
          new THREE.Vector2(0.172, 1.24),
          new THREE.Vector2(0.184, 1.38),
          new THREE.Vector2(0.16, 1.46),
        ]
      : [
          new THREE.Vector2(0.132, 1.12),
          new THREE.Vector2(0.152, 1.18),
          new THREE.Vector2(0.184, 1.24),
          new THREE.Vector2(0.208, 1.31),
          new THREE.Vector2(0.206, 1.36),
          new THREE.Vector2(0.182, 1.415),
          new THREE.Vector2(0.162, 1.435),
        ];
    const bodice = new THREE.Mesh(new THREE.LatheGeometry(bodicePts, 40), bodiceMat);
    bodice.castShadow = true;
    bodice.receiveShadow = true;

    const beltMesh = new THREE.Mesh(
      new THREE.TorusGeometry(isChild ? 0.158 : 0.142, 0.019, 12, 40),
      accentMat
    );
    beltMesh.rotation.x = Math.PI / 2;
    beltMesh.position.y = 1.135;

    const necklineTrim = new THREE.Mesh(
      new THREE.TorusGeometry(isChild ? 0.16 : 0.168, 0.011, 12, 36),
      accentMat
    );
    necklineTrim.rotation.x = Math.PI / 2;
    necklineTrim.position.y = isChild ? 1.45 : 1.422;

    const brooch = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 12), accentMat);
    brooch.scale.set(1.2, 0.9, 0.7);
    brooch.position.set(0, 1.135, isChild ? 0.168 : 0.152);

    let skirtPts;
    let pleatCount = 10;
    let waveAmp = 0.028;

    if (silhouette === 'ballgown' || silhouette === 'wedding') {
      skirtPts = [
        new THREE.Vector2(0.62, 0.06),
        new THREE.Vector2(0.56, 0.28),
        new THREE.Vector2(0.47, 0.56),
        new THREE.Vector2(0.36, 0.8),
        new THREE.Vector2(0.24, 0.98),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      waveAmp = 0.036;
    } else if (silhouette === 'anarkali') {
      skirtPts = [
        new THREE.Vector2(0.54, 0.06),
        new THREE.Vector2(0.46, 0.34),
        new THREE.Vector2(0.36, 0.64),
        new THREE.Vector2(0.25, 0.9),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      pleatCount = 14;
      waveAmp = 0.04;
    } else if (silhouette === 'mermaid') {
      skirtPts = [
        new THREE.Vector2(0.48, 0.06),
        new THREE.Vector2(0.28, 0.26),
        new THREE.Vector2(0.19, 0.48),
        new THREE.Vector2(0.21, 0.72),
        new THREE.Vector2(0.23, 0.92),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      waveAmp = 0.016;
    } else if (silhouette === 'skater' || silhouette === 'schoolGirl') {
      skirtPts = [
        new THREE.Vector2(0.42, 0.42),
        new THREE.Vector2(0.36, 0.64),
        new THREE.Vector2(0.27, 0.9),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      pleatCount = 12;
      waveAmp = 0.03;
      addLowerLegs();
    } else if (silhouette === 'aline') {
      skirtPts = [
        new THREE.Vector2(0.38, 0.32),
        new THREE.Vector2(0.33, 0.56),
        new THREE.Vector2(0.26, 0.86),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      addLowerLegs();
    } else {
      // Skirt & modest top (midi length)
      skirtPts = [
        new THREE.Vector2(0.34, 0.28),
        new THREE.Vector2(0.3, 0.56),
        new THREE.Vector2(0.24, 0.88),
        new THREE.Vector2(isChild ? 0.155 : 0.132, 1.135),
      ];
      addLowerLegs();
    }

    const skirtGeo = new THREE.LatheGeometry(skirtPts, 48);
    const pos = skirtGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r > 0.05 && y < 1.08) {
        const angle = Math.atan2(z, x);
        const hf = Math.max(0, 1 - y / 1.12);
        const fold = 1 + Math.sin(angle * pleatCount) * waveAmp * hf;
        pos.setX(i, x * fold);
        pos.setZ(i, z * fold);
      }
    }
    skirtGeo.computeVertexNormals();

    const skirt = new THREE.Mesh(skirtGeo, gownMat);
    skirt.castShadow = true;
    skirt.receiveShadow = true;

    group.add(bodice, beltMesh, necklineTrim, brooch, skirt);

    // Modest blouse sleeves for skirtTop, schoolGirl, anarkali, and casual dress
    if (['skirtTop', 'schoolGirl', 'anarkali'].includes(silhouette)) {
      addSleeves(silhouette === 'anarkali' ? 0.5 : 0.34, bodiceMat, 0.048, 0.038);
    }

    // Sheer bridal veil trailing behind wedding dress
    if (silhouette === 'wedding') {
      const veil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.68, 1.56, 28, 1, true, Math.PI * 0.6, Math.PI * 0.8),
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: 0.45,
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
        })
      );
      veil.position.set(0, 0.86, -0.06);
      group.add(veil);
    }

    // Traditional draped dupatta stole for Anarkali
    if (silhouette === 'anarkali') {
      const dupatta = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.15, 0.03),
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(accentColor),
          roughness: 0.32,
          metalness: 0.35,
          transparent: true,
          opacity: 0.86,
        })
      );
      dupatta.position.set(-0.18, 0.94, 0.14);
      dupatta.rotation.z = 0.22;
      group.add(dupatta);
    }
  }

  // ---- All 14 Real Toggleable 3D Accessories ----
  if (accessories.includes('hairAcc') || accessories.includes('crown')) {
    const crownGroup = new THREE.Group();
    crownGroup.position.y = headCenterY + 0.03;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.011, 10, 28), accentMat);
    band.rotation.x = Math.PI / 2;
    crownGroup.add(band);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.072, 8), accentMat);
      spike.position.set(Math.cos(a) * 0.07, 0.036, Math.sin(a) * 0.07);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), materials.crystal);
      pearl.position.set(Math.cos(a) * 0.07, 0.076, Math.sin(a) * 0.07);
      crownGroup.add(spike, pearl);
    }
    group.add(crownGroup);
  }

  if (accessories.includes('hat')) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.022, 32), gownMat);
    brim.position.y = headCenterY + 0.04;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.11, 24), gownMat);
    crown.position.y = headCenterY + 0.1;
    const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.016, 10, 28), accentMat);
    ribbon.rotation.x = Math.PI / 2;
    ribbon.position.y = headCenterY + 0.068;
    group.add(brim, crown, ribbon);
  }

  if (accessories.includes('necklace')) {
    const necklace = new THREE.Mesh(
      new THREE.TorusGeometry(isMasculine ? 0.078 : 0.076, 0.011, 12, 32),
      accentMat
    );
    necklace.rotation.x = Math.PI / 2 + 0.14;
    necklace.position.set(0, 1.485, 0.012);
    const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), materials.crystal);
    pendant.position.set(0, 1.455, 0.095);
    group.add(necklace, pendant);
  }

  if (accessories.includes('earrings')) {
    for (const side of [-1, 1]) {
      const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.02, 0), accentMat);
      drop.scale.set(0.7, 1.5, 0.7);
      drop.position.set(side * 0.09, headCenterY - 0.02, 0.01);
      group.add(drop);
    }
  }

  if (accessories.includes('bracelet')) {
    const br = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 10, 24), accentMat);
    br.rotation.x = Math.PI / 2;
    br.position.set(chestR + 0.055, 0.96, 0);
    group.add(br);
  }

  if (accessories.includes('watch')) {
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.01, 10, 24), materials.darkBronze);
    strap.rotation.x = Math.PI / 2;
    strap.position.set(-(chestR + 0.055), 0.96, 0);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 16), accentMat);
    dial.rotation.z = Math.PI / 2;
    dial.position.set(-(chestR + 0.105), 0.96, 0.01);
    group.add(strap, dial);
  }

  if (accessories.includes('ring')) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.008, 8, 16), accentMat);
    ring.position.set(chestR + 0.06, 0.87, 0.02);
    const gem = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), materials.crystal);
    gem.position.set(chestR + 0.08, 0.87, 0.032);
    group.add(ring, gem);
  }

  if (accessories.includes('tie')) {
    const bowL = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.055, 8), accentMat);
    bowL.rotation.z = -Math.PI / 2;
    bowL.position.set(-0.028, 1.475, chestR - 0.06);
    const bowR = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.055, 8), accentMat);
    bowR.rotation.z = Math.PI / 2;
    bowR.position.set(0.028, 1.475, chestR - 0.06);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), accentMat);
    knot.position.set(0, 1.475, chestR - 0.055);
    group.add(bowL, bowR, knot);
  }

  if (accessories.includes('pocketSquare')) {
    const sq = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.035, 0.015), accentMat);
    sq.position.set(0.095, 1.35, chestR - 0.008);
    sq.rotation.z = 0.25;
    group.add(sq);
  }

  if (accessories.includes('belt')) {
    const b = new THREE.Mesh(
      new THREE.TorusGeometry(isMasculine ? 0.19 : 0.15, 0.024, 12, 36),
      materials.darkBronze
    );
    b.rotation.x = Math.PI / 2;
    b.position.y = 1.135;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.048, 0.024), accentMat);
    buckle.position.set(0, 1.135, (isMasculine ? 0.19 : 0.15) + 0.012);
    group.add(b, buckle);
  }

  if (accessories.includes('scarf') || accessories.includes('cape')) {
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 12, 28), accentMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.set(0, 1.47, 0);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.56, 0.026), accentMat);
    tail.position.set(0.08, 1.2, chestR - 0.02);
    tail.rotation.z = -0.1;
    const capeGeo = new THREE.CylinderGeometry(
      0.22,
      0.56,
      1.24,
      28,
      1,
      true,
      Math.PI * 0.62,
      Math.PI * 0.76
    );
    const cape = new THREE.Mesh(
      capeGeo,
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(accentColor),
        roughness: 0.35,
        metalness: 0.3,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      })
    );
    cape.position.set(0, 0.85, -0.04);
    group.add(scarfRing, tail, cape);
  }

  if (accessories.includes('handbag') || accessories.includes('clutch')) {
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.07), accentMat);
    bag.position.set(0.36, 0.88, 0.14);
    bag.rotation.set(0.05, -0.35, 0.1);
    bag.castShadow = true;
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.065, 0.01, 10, 20, Math.PI),
      materials.darkBronze
    );
    handle.position.set(0.36, 0.96, 0.14);
    handle.rotation.y = -0.35;
    group.add(bag, handle);
  }

  if (accessories.includes('sunglasses')) {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b1718, roughness: 0.2, metalness: 0.8 });
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.038, 0.016), frameMat);
      lens.position.set(side * 0.04, headCenterY + 0.01, 0.072);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.044, 0.01), accentMat);
      rim.position.set(side * 0.04, headCenterY + 0.01, 0.066);
      group.add(lens, rim);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.008, 0.016), accentMat);
    bridge.position.set(0, headCenterY + 0.014, 0.072);
    group.add(bridge);
  }

  if (accessories.includes('shoes')) {
    const shoeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentColor),
      roughness: 0.24,
      metalness: 0.65,
    });
    for (const side of [-1, 1]) {
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.062, 0.18), shoeMat);
      shoe.position.set(side * 0.09, 0.055, 0.05);
      shoe.castShadow = true;
      group.add(shoe);
    }
  }

  group.scale.setScalar(catMeta.scale);
  return group;
}

/**
 * Grand central showcase platform + dynamic hero / family / battle mannequin mount.
 */
function buildShowcasePlatform(materials) {
  const group = new THREE.Group();
  group.name = 'central-showcase';
  group.position.set(0, 0, -0.3);

  // Lower marble tier
  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.24, 0.2, 64), materials.marblePlinth);
  tier1.position.y = 0.1;
  tier1.receiveShadow = true;
  tier1.castShadow = true;

  const goldRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.16, 0.025, 12, 72), materials.champagneGold);
  goldRing1.rotation.x = Math.PI / 2;
  goldRing1.position.y = 0.2;

  // Warm recessed LED glow ring between tiers
  const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.03, 12, 64), materials.plinthGlow);
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = 0.22;

  // Upper marble turntable dais
  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.66, 0.22, 64), materials.marblePlinth);
  tier2.position.y = 0.31;
  tier2.receiveShadow = true;
  tier2.castShadow = true;

  const goldRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.028, 12, 64), materials.champagneGold);
  goldRing2.rotation.x = Math.PI / 2;
  goldRing2.position.y = 0.42;

  // Delicate center brass inlay disc
  const inlay = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.015, 48), materials.champagneGold);
  inlay.position.y = 0.425;

  // Rotating dynamic mannequin stage mount (holds hero, family trio, or battle duel!)
  const turntable = new THREE.Group();
  turntable.position.y = 0.43;

  const heroMount = new THREE.Group();
  const sideMountLeft = new THREE.Group();
  sideMountLeft.position.set(-0.78, 0, -0.22);
  const sideMountRight = new THREE.Group();
  sideMountRight.position.set(0.78, 0, -0.22);

  turntable.add(heroMount, sideMountLeft, sideMountRight);

  // Subtle decorative champagne stanchions curving behind the platform
  const stanchionAngles = [-2.45, -1.85, -1.25, -0.65];
  const postPositions = [];
  for (const ang of stanchionAngles) {
    const px = Math.cos(ang) * 2.55;
    const pz = Math.sin(ang) * 2.55;
    postPositions.push(new THREE.Vector3(px, 0.78, pz));

    const sBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.05, 20), materials.champagneGold);
    sBase.position.set(px, 0.025, pz);
    sBase.castShadow = true;

    const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.82, 14), materials.champagneGold);
    sPole.position.set(px, 0.43, pz);
    sPole.castShadow = true;

    const sTop = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 14), materials.champagneGold);
    sTop.position.set(px, 0.86, pz);

    group.add(sBase, sPole, sTop);
  }

  for (let i = 0; i < postPositions.length - 1; i++) {
    const a = postPositions[i];
    const b = postPositions[i + 1];
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    mid.y -= 0.18;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const rope = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.022, 10, false), materials.dustyRose);
    rope.castShadow = true;
    group.add(rope);
  }

  group.add(tier1, goldRing1, glowRing, tier2, goldRing2, inlay, turntable);
  tagInteractive(group, 'showcase', 'Centerpiece Couture Gown', 'showcase');

  return { group, turntable, heroMount, sideMountLeft, sideMountRight, glowRing };
}

/**
 * Luxury champagne-gold garment display rack populated with hanging couture pieces.
 */
function buildClothingRack(materials, x, z, rotY, garmentColors) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const rackW = 2.4;
  const rackH = 1.92;

  // Marble plinth base
  const base = new THREE.Mesh(new THREE.BoxGeometry(rackW + 0.36, 0.12, 0.68), materials.marblePlinth);
  base.position.y = 0.06;
  base.castShadow = true;
  base.receiveShadow = true;

  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(rackW + 0.38, 0.025, 0.7), materials.champagneGold);
  baseTrim.position.y = 0.125;

  // Arched champagne-gold rail frame
  const leftPost = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, rackH - 0.16, 16), materials.champagneGold);
  leftPost.position.set(-rackW / 2, 0.12 + (rackH - 0.16) / 2, 0);
  leftPost.castShadow = true;

  const rightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, rackH - 0.16, 16), materials.champagneGold);
  rightPost.position.set(rackW / 2, 0.12 + (rackH - 0.16) / 2, 0);
  rightPost.castShadow = true;

  const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, rackW + 0.04, 16), materials.champagneGold);
  topRail.rotation.z = Math.PI / 2;
  topRail.position.set(0, rackH, 0);
  topRail.castShadow = true;

  const midRail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, rackW, 12), materials.antiqueGold);
  midRail.rotation.z = Math.PI / 2;
  midRail.position.set(0, 0.36, 0);

  // Decorative curved corner elbows
  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 14), materials.champagneGold);
    cap.position.set(side * (rackW / 2), rackH, 0);
    group.add(cap);
  }

  // Hanging couture garments with hangers
  const count = garmentColors.length;
  for (let i = 0; i < count; i++) {
    const gx = -rackW / 2 + 0.3 + (i / (count - 1)) * (rackW - 0.6);
    const mat = garmentColors[i];

    // Hook
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.008, 8, 16, Math.PI * 1.4), materials.champagneGold);
    hook.position.set(gx, rackH + 0.005, 0);
    hook.rotation.z = 0.4;

    // Wooden shoulder hanger bar
    const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.44), materials.warmWood);
    hanger.position.set(gx, rackH - 0.14, 0);
    hanger.rotation.y = 0.08 * (i % 2 === 0 ? 1 : -1);

    // Sculpted hanging dress / blazer volume
    const gLen = 0.85 + (i % 3) * 0.18;
    const gW = 0.11 + (i % 2) * 0.025;
    const garment = new THREE.Mesh(new THREE.BoxGeometry(gW, gLen, 0.46), mat);
    garment.position.set(gx, rackH - 0.16 - gLen / 2, 0);
    garment.rotation.y = hanger.rotation.y;
    garment.castShadow = true;
    garment.receiveShadow = true;

    // Soft draped shoulder rounding
    const shoulders = new THREE.Mesh(
      new THREE.CylinderGeometry(gW / 2, gW / 2, 0.46, 12),
      mat
    );
    shoulders.rotation.x = Math.PI / 2;
    shoulders.position.set(gx, rackH - 0.16, 0);
    shoulders.rotation.z = -hanger.rotation.y;

    group.add(hook, hanger, garment, shoulders);
  }

  // Luxury stacked boutique shoe boxes on lower rack shelf
  const boxColors = [materials.trimPearl, materials.velvetBlush, materials.satinChampagne];
  for (let b = 0; b < 3; b++) {
    const sbox = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.28), boxColors[b]);
    sbox.position.set(-0.62 + b * 0.62, 0.2, 0);
    sbox.castShadow = true;
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.025, 0.29), materials.champagneGold);
    ribbon.position.set(-0.62 + b * 0.62, 0.26, 0);
    group.add(sbox, ribbon);
  }

  group.add(base, baseTrim, leftPost, rightPost, topRail, midRail);
  tagInteractive(group, 'rack', 'Couture Collection Rack', 'rack');
  return group;
}

/**
 * Fashion designer drafting & sketching table with swatches, sketches, pins & stool.
 */
function buildDesignTable(materials, x, z, rotY) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const w = 2.15;
  const d = 1.02;
  const h = 0.84;

  // Thick pearl-marble tabletop with champagne gold rim
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.075, d), materials.marblePlinth);
  top.position.y = h;
  top.castShadow = true;
  top.receiveShadow = true;

  const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, 0.04, d + 0.03), materials.champagneGold);
  rim.position.y = h - 0.04;

  // Sleek warm-wood apron drawer
  const apron = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.11, d - 0.16), materials.warmWood);
  apron.position.y = h - 0.1;

  for (const dx of [-0.45, 0.45]) {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), materials.champagneGold);
    knob.position.set(dx, h - 0.1, d / 2 - 0.07);
    group.add(knob);
  }

  // Tapered champagne-gold legs
  for (const lx of [-w / 2 + 0.16, w / 2 - 0.16]) {
    for (const lz of [-d / 2 + 0.14, d / 2 - 0.14]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.02, h - 0.05, 16),
        materials.champagneGold
      );
      leg.position.set(lx, (h - 0.05) / 2, lz);
      leg.castShadow = true;
      group.add(leg);
    }
  }

  // Sketching pad with fashion croquis illustration on tabletop
  const sketchTex = createFashionSketchTexture(1);
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.014, 0.72),
    new THREE.MeshStandardMaterial({ map: sketchTex, roughness: 0.75 })
  );
  pad.position.set(-0.25, h + 0.046, 0.05);
  pad.rotation.y = -0.1;
  pad.receiveShadow = true;

  // Brass architect desk lamp
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.03, 20), materials.champagneGold);
  lampBase.position.set(-0.78, h + 0.052, -0.26);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.48, 12), materials.champagneGold);
  lampStem.position.set(-0.78, h + 0.29, -0.26);
  lampStem.rotation.z = -0.22;
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.18, 20, 1, true), materials.champagneGold);
  lampShade.position.set(-0.62, h + 0.5, -0.22);
  lampShade.rotation.z = -0.5;
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), materials.warmBulb);
  lampBulb.position.set(-0.63, h + 0.46, -0.22);

  // Draped fabric swatches fanning across table
  const swatchMats = [materials.velvetBlush, materials.satinChampagne, materials.emeraldSilk, materials.dustyRose];
  for (let s = 0; s < swatchMats.length; s++) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.34), swatchMats[s]);
    sw.position.set(0.45 + s * 0.08, h + 0.046 + s * 0.018, -0.08 + s * 0.05);
    sw.rotation.y = 0.28 - s * 0.16;
    sw.castShadow = true;
    group.add(sw);
  }

  // Velvet pincushion + golden dressmaker pins
  const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), materials.dustyRose);
  cushion.scale.y = 0.65;
  cushion.position.set(0.26, h + 0.068, 0.28);
  for (let p = 0; p < 5; p++) {
    const ang = (p / 5) * Math.PI * 2;
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), materials.champagneGold);
    pin.position.set(0.26 + Math.cos(ang) * 0.032, h + 0.12, 0.28 + Math.sin(ang) * 0.032);
    group.add(pin);
  }

  // Rolled mini silk spool
  const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 18), materials.silkIvory);
  spool.rotation.z = Math.PI / 2;
  spool.position.set(0.55, h + 0.092, -0.32);

  // Upholstered cream bouclé stool in front
  const stool = new THREE.Group();
  stool.position.set(-0.2, 0, 0.88);
  const sCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.26, 0.11, 28), materials.boucleCream);
  sCushion.position.y = 0.56;
  sCushion.castShadow = true;
  const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 10, 28), materials.champagneGold);
  sRing.rotation.x = Math.PI / 2;
  sRing.position.y = 0.51;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.52, 12), materials.champagneGold);
    sLeg.position.set(Math.cos(a) * 0.17, 0.26, Math.sin(a) * 0.17);
    sLeg.rotation.z = -Math.cos(a) * 0.12;
    sLeg.rotation.x = Math.sin(a) * 0.12;
    sLeg.castShadow = true;
    stool.add(sLeg);
  }
  stool.add(sCushion, sRing);

  group.add(top, rim, apron, pad, lampBase, lampStem, lampShade, lampBulb, cushion, spool, stool);
  tagInteractive(group, 'designTable', 'Couture Design Table', 'designTable');
  return group;
}

/**
 * Tall arched boutique fabric display shelf with rolled silk bolts & folded stacks.
 */
function buildFabricShelf(materials, x, z, rotY) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const w = 2.6;
  const h = 4.1;
  const d = 0.58;

  // Back pearl panel
  const back = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.5, 0.06), materials.trimPearl);
  back.position.set(0, (h - 0.5) / 2, -d / 2 + 0.03);
  back.receiveShadow = true;

  // Side champagne-gold frame columns
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, h - 0.4, d), materials.champagneGold);
    post.position.set(side * (w / 2), (h - 0.4) / 2, 0);
    post.castShadow = true;
    group.add(post);
  }

  // Lower marble cabinet base
  const cab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.72, d), materials.marblePlinth);
  cab.position.set(0, 0.36, 0);
  cab.receiveShadow = true;
  cab.castShadow = true;

  // Shelves
  const shelfYs = [0.76, 1.48, 2.2, 2.92, 3.64];
  const textileMats = [
    materials.silkIvory,
    materials.velvetBlush,
    materials.satinChampagne,
    materials.emeraldSilk,
    materials.dustyRose,
    materials.noirVelvet,
    materials.boucleCream,
  ];

  for (let s = 0; s < shelfYs.length; s++) {
    const sy = shelfYs[s];
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.05, d), materials.trimPearl);
    shelf.position.set(0, sy, 0);
    shelf.receiveShadow = true;
    const lip = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.025, 0.03), materials.champagneGold);
    lip.position.set(0, sy, d / 2);
    group.add(shelf, lip);

    if (s < 2) {
      // Standing rolled fabric bolts
      for (let i = 0; i < 6; i++) {
        const bx = -w / 2 + 0.32 + i * 0.39;
        const bh = 0.56 + ((i + s) % 3) * 0.05;
        const bolt = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, bh, 20),
          textileMats[(i + s * 2) % textileMats.length]
        );
        bolt.position.set(bx, sy + 0.025 + bh / 2, 0);
        bolt.castShadow = true;
        group.add(bolt);
      }
    } else if (s === 2 || s === 3) {
      // Folded horizontal fabric stacks + boutique hatboxes
      for (let stack = 0; stack < 3; stack++) {
        const sx = -0.78 + stack * 0.78;
        for (let layer = 0; layer < 4; layer++) {
          const cloth = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.08, 0.42),
            textileMats[(stack + layer + s) % textileMats.length]
          );
          cloth.position.set(sx, sy + 0.065 + layer * 0.082, 0.02);
          cloth.rotation.y = (layer % 2 === 0 ? 1 : -1) * 0.03;
          cloth.castShadow = true;
          group.add(cloth);
        }
      }
    } else if (s === 4) {
      // Crown decorative hat boxes & glass perfume bottles
      for (const hx of [-0.75, 0.75]) {
        const hatbox = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.28, 24), materials.trimPearl);
        hatbox.position.set(hx, sy + 0.165, 0);
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.06, 24), materials.champagneGold);
        lid.position.set(hx, sy + 0.31, 0);
        group.add(hatbox, lid);
      }
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.22, 16), materials.crystal);
      bottle.position.set(0, sy + 0.135, 0);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 14), materials.champagneGold);
      cap.position.set(0, sy + 0.27, 0);
      group.add(bottle, cap);
    }
  }

  // Crown cornice top
  const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.12, d + 0.1), materials.champagneGold);
  crown.position.set(0, h - 0.35, 0);

  group.add(back, cab, crown);
  tagInteractive(group, 'shelves', 'Atelier Fabric Archive', 'shelves');
  return group;
}

/**
 * Decorative full-length arched mirror with REAL Three.js Reflector surface.
 */
function buildFullLengthMirror(materials, x, z, rotY) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const w = 1.68;
  const h = 3.05;
  const archR = w / 2;
  const rectH = h - archR;

  // Backing frame
  const backing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, rectH, 0.09), materials.champagneGold);
  backing.position.set(0, rectH / 2 + 0.08, 0);
  backing.castShadow = true;

  const archBack = new THREE.Mesh(
    new THREE.CylinderGeometry(archR + 0.09, archR + 0.09, 0.09, 36, 1, false, 0, Math.PI),
    materials.champagneGold
  );
  archBack.rotation.x = Math.PI / 2;
  archBack.rotation.y = Math.PI / 2;
  archBack.position.set(0, rectH + 0.08, 0);

  // Single unified arched reflective mirror surface (zero seam, half the render cost)
  const mw = w - 0.04;
  const mr = mw / 2;
  const mirrorShape = new THREE.Shape();
  mirrorShape.moveTo(-mr, 0);
  mirrorShape.lineTo(mr, 0);
  mirrorShape.lineTo(mr, rectH);
  mirrorShape.absarc(0, rectH, mr, 0, Math.PI, false);
  mirrorShape.lineTo(-mr, 0);

  const mirrorGeo = new THREE.ShapeGeometry(mirrorShape, 36);
  const mirror = new Reflector(mirrorGeo, {
    clipBias: 0.004,
    textureWidth: 512,
    textureHeight: 512,
    color: 0xe8dfd3,
  });
  mirror.position.set(0, 0.08, 0.055);

  // Subtle gold beveled rim molding
  const rimTorus = new THREE.Mesh(
    new THREE.TorusGeometry(archR, 0.055, 14, 40, Math.PI),
    materials.champagneGold
  );
  rimTorus.position.set(0, rectH + 0.08, 0.06);

  for (const side of [-1, 1]) {
    const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, rectH, 0.12), materials.champagneGold);
    sideBar.position.set(side * (w / 2), rectH / 2 + 0.08, 0.05);
    group.add(sideBar);
  }

  // Soft warm vanity halo bar along top arch rim
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.34, 0.12, 0.28), materials.marblePlinth);
  basePlinth.position.set(0, 0.06, 0.08);
  basePlinth.receiveShadow = true;

  // Ornate crown crest finial on top of mirror arch
  const crest = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 14), materials.champagneGold);
  crest.position.set(0, h + 0.2, 0.06);

  group.add(backing, archBack, mirror, rimTorus, basePlinth, crest);
  tagInteractive(group, 'mirror', 'Fitting Salon Mirror', 'mirror');
  return group;
}

/**
 * Multi-tier crystal & champagne-gold chandelier.
 */
function buildChandelier(materials, x, y, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  // Ceiling chain rod
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 12), materials.champagneGold);
  chain.position.y = 0.72;
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 16), materials.champagneGold);
  hub.position.y = 0.08;

  // Three stepped champagne-gold rings with hanging crystal prisms & warm bulbs
  const tiers = [
    { r: 0.95, y: -0.05, count: 16, bulbs: 8 },
    { r: 0.62, y: -0.45, count: 12, bulbs: 6 },
    { r: 0.32, y: -0.82, count: 8, bulbs: 0 },
  ];

  const dropGeo = new THREE.OctahedronGeometry(0.055, 0);
  const bulbGeo = new THREE.SphereGeometry(0.048, 12, 10);

  for (const t of tiers) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(t.r, 0.026, 12, 48),
      materials.champagneGold
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = t.y;
    group.add(ring);

    for (let i = 0; i < t.count; i++) {
      const a = (i / t.count) * Math.PI * 2;
      const cx = Math.cos(a) * t.r;
      const cz = Math.sin(a) * t.r;
      const crystal = new THREE.Mesh(dropGeo, materials.crystal);
      crystal.scale.set(0.65, 2.1, 0.65);
      crystal.position.set(cx, t.y - 0.14, cz);
      group.add(crystal);
    }

    for (let b = 0; b < t.bulbs; b++) {
      const a = (b / t.bulbs) * Math.PI * 2 + 0.15;
      const bx = Math.cos(a) * (t.r + 0.09);
      const bz = Math.sin(a) * (t.r + 0.09);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.12), materials.champagneGold);
      arm.position.set(Math.cos(a) * (t.r + 0.045), t.y + 0.02, Math.sin(a) * (t.r + 0.045));
      arm.rotation.y = -a + Math.PI / 2;

      const candle = new THREE.Mesh(bulbGeo, materials.warmBulb);
      candle.position.set(bx, t.y + 0.08, bz);
      group.add(arm, candle);
    }
  }

  // Final teardrop pendant at bottom center
  const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), materials.crystal);
  pendant.scale.set(0.75, 1.5, 0.75);
  pendant.position.y = -1.1;

  group.add(chain, hub, pendant);
  group.scale.setScalar(scale);
  return group;
}

/**
 * Tufted velvet salon bench with champagne-gold legs.
 */
function buildSalonBench(materials, x, z, rotY) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.22, 0.74), materials.boucleCream);
  seat.position.y = 0.44;
  seat.castShadow = true;
  seat.receiveShadow = true;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.06, 0.78), materials.champagneGold);
  frame.position.y = 0.31;

  for (const lx of [-0.74, 0.74]) {
    for (const lz of [-0.27, 0.27]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.32, 14), materials.champagneGold);
      leg.position.set(lx, 0.16, lz);
      leg.castShadow = true;
      group.add(leg);
    }
  }

  group.add(seat, frame);
  return group;
}

/**
 * Sculptural ceramic vase with golden-ivory botanical stems.
 */
function buildPlanterVase(materials, x, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.18, 0.0),
    new THREE.Vector2(0.28, 0.36),
    new THREE.Vector2(0.23, 0.74),
    new THREE.Vector2(0.12, 0.94),
    new THREE.Vector2(0.14, 1.0),
  ];
  const vase = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), materials.ceramicCream);
  vase.castShadow = true;
  vase.receiveShadow = true;

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.015, 10, 24), materials.champagneGold);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.94;

  group.add(vase, collar);

  // Delicate ivory-gold pampas plumes
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const tilt = 0.16 + (i % 3) * 0.1;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.01, 0.95, 6),
      materials.antiqueGold
    );
    stem.position.set(Math.cos(a) * 0.08, 1.32, Math.sin(a) * 0.08);
    stem.rotation.z = -Math.cos(a) * tilt;
    stem.rotation.x = Math.sin(a) * tilt;

    const plume = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      materials.boucleCream
    );
    plume.scale.set(0.7, 2.5, 0.7);
    plume.position.set(Math.cos(a) * (0.1 + tilt * 0.8), 1.72, Math.sin(a) * (0.1 + tilt * 0.8));
    plume.rotation.z = -Math.cos(a) * tilt;
    plume.rotation.x = Math.sin(a) * tilt;

    group.add(stem, plume);
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Floating golden sunlit dust motes for cinematic atmosphere.
 */
function buildGoldenDust() {
  const count = 180;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 1] = 0.5 + Math.random() * 5.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf4d89f,
    size: 0.048,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.name = 'golden-dust';
  return pts;
}

export function buildFurniture(materials) {
  const group = new THREE.Group();
  group.name = 'atelier-furniture';

  // 1. Central Fashion Showcase Platform + Dynamic Mounts
  const { group: showcase, turntable, heroMount, sideMountLeft, sideMountRight, glowRing } =
    buildShowcasePlatform(materials);
  group.add(showcase);

  // 2. Supporting Couture Mannequins placed gracefully around the salon
  const supportingSpecs = [
    { x: -3.7, z: -2.9, rotY: 0.52, gown: materials.velvetBlush, style: 'ballgown', scale: 1.06 },
    { x: 3.7, z: -2.9, rotY: -0.52, gown: materials.emeraldSilk, style: 'mermaid', scale: 1.06 },
    { x: -3.9, z: 2.35, rotY: 0.9, gown: materials.satinChampagne, style: 'column', scale: 1.04 },
    { x: 3.9, z: 2.35, rotY: -0.9, gown: materials.noirVelvet, style: 'mermaid', scale: 1.04 },
  ];
  for (const spec of supportingSpecs) {
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.62, 0.14, 36),
      materials.marblePlinth
    );
    pedestal.position.set(spec.x, 0.07, spec.z);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;

    const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.015, 10, 36), materials.champagneGold);
    pRing.rotation.x = Math.PI / 2;
    pRing.position.set(spec.x, 0.145, spec.z);

    const mannequin = createMannequin({
      gownMat: spec.gown,
      accentMat: materials.champagneGold,
      standMat: materials.antiqueGold,
      linenMat: materials.mannequinLinen,
      style: spec.style,
      scale: spec.scale,
    });
    mannequin.position.set(spec.x, 0.14, spec.z);
    mannequin.rotation.y = spec.rotY;

    group.add(pedestal, pRing, mannequin);
  }

  // 3. Luxury Clothing Display Racks
  group.add(
    buildClothingRack(materials, -6.1, 1.35, Math.PI / 2, [
      materials.silkIvory,
      materials.satinChampagne,
      materials.velvetBlush,
      materials.dustyRose,
      materials.noirVelvet,
      materials.boucleCream,
      materials.emeraldSilk,
    ])
  );
  group.add(
    buildClothingRack(materials, 6.1, 1.35, -Math.PI / 2, [
      materials.noirVelvet,
      materials.emeraldSilk,
      materials.satinChampagne,
      materials.silkIvory,
      materials.velvetBlush,
      materials.dustyRose,
      materials.boucleCream,
    ])
  );

  // 4. Fashion Design Tables
  group.add(buildDesignTable(materials, -5.85, -3.25, 0.55));
  group.add(buildDesignTable(materials, 5.85, -3.25, -0.55));

  // 5. Tall Fabric Display Shelves flanking the grand back wall portal
  group.add(buildFabricShelf(materials, -5.45, -7.12, 0));
  group.add(buildFabricShelf(materials, 5.45, -7.12, 0));

  // 6. Decorative Full-Length Mirrors (real Reflector glass!)
  group.add(buildFullLengthMirror(materials, 8.86, -3.85, -Math.PI / 2));
  group.add(buildFullLengthMirror(materials, 8.86, 3.85, -Math.PI / 2));

  // 7. Elegant Chandeliers
  const mainChandelier = buildChandelier(materials, 0, 5.25, -0.3, 1.18);
  const leftChandelier = buildChandelier(materials, -5.2, 5.45, 0.1, 0.72);
  const rightChandelier = buildChandelier(materials, 5.2, 5.45, 0.1, 0.72);
  group.add(mainChandelier, leftChandelier, rightChandelier);

  // 8. Plush Salon Benches & Ceramic Botanical Vases
  group.add(buildSalonBench(materials, 0, 3.35, 0));
  group.add(buildPlanterVase(materials, -2.55, -6.55, 1.1));
  group.add(buildPlanterVase(materials, 2.55, -6.55, 1.1));
  group.add(buildPlanterVase(materials, -7.6, 5.8, 0.95));
  group.add(buildPlanterVase(materials, 7.6, 5.8, 0.95));

  // 9. Golden Sunlit Atmosphere Particles
  const dust = buildGoldenDust();
  group.add(dust);

  return {
    group,
    turntable,
    heroMount,
    sideMountLeft,
    sideMountRight,
    glowRing,
    mainChandelier,
    dust,
  };
}
