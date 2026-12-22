import * as THREE from 'three';
import { createFashionSketchTexture } from './textures.js';

export const ROOM = {
  width: 18,
  depth: 15,
  height: 6.6,
  halfW: 9,
  halfD: 7.5,
};

function addWainscotingPanel(group, x, y, z, width, height, rotY, trimMat, goldMat) {
  const panel = new THREE.Group();
  panel.position.set(x, y, z);
  panel.rotation.y = rotY;

  const thickness = 0.05;
  const depth = 0.06;

  // Outer pearl molding rectangle
  const top = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, depth), trimMat);
  top.position.y = height / 2;
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, depth), trimMat);
  bottom.position.y = -height / 2;
  const left = new THREE.Mesh(new THREE.BoxGeometry(thickness, height, depth), trimMat);
  left.position.x = -width / 2;
  const right = new THREE.Mesh(new THREE.BoxGeometry(thickness, height, depth), trimMat);
  right.position.x = width / 2;

  panel.add(top, bottom, left, right);

  // Inner hairline champagne-gold inlay
  const inset = 0.14;
  const gThick = 0.018;
  const gTop = new THREE.Mesh(new THREE.BoxGeometry(width - inset * 2, gThick, 0.03), goldMat);
  gTop.position.set(0, height / 2 - inset, 0.015);
  const gBottom = new THREE.Mesh(new THREE.BoxGeometry(width - inset * 2, gThick, 0.03), goldMat);
  gBottom.position.set(0, -height / 2 + inset, 0.015);
  const gLeft = new THREE.Mesh(new THREE.BoxGeometry(gThick, height - inset * 2, 0.03), goldMat);
  gLeft.position.set(-width / 2 + inset, 0, 0.015);
  const gRight = new THREE.Mesh(new THREE.BoxGeometry(gThick, height - inset * 2, 0.03), goldMat);
  gRight.position.set(width / 2 - inset, 0, 0.015);

  panel.add(gTop, gBottom, gLeft, gRight);
  group.add(panel);
}

function addPilaster(group, x, z, rotY, trimMat, goldMat) {
  const p = new THREE.Group();
  p.position.set(x, 0, z);
  p.rotation.y = rotY;

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.24), trimMat);
  base.position.y = 0.21;
  base.receiveShadow = true;

  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.28), goldMat);
  baseTrim.position.y = 0.43;

  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.52, ROOM.height - 1.05, 0.16), trimMat);
  shaft.position.y = 0.44 + (ROOM.height - 1.05) / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;

  // Delicate vertical fluting accent strips
  for (const fx of [-0.14, 0, 0.14]) {
    const flute = new THREE.Mesh(new THREE.BoxGeometry(0.025, ROOM.height - 1.5, 0.03), goldMat);
    flute.position.set(fx, 0.44 + (ROOM.height - 1.05) / 2, 0.085);
    p.add(flute);
  }

  const capGold = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 0.24), goldMat);
  capGold.position.y = ROOM.height - 0.58;

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.26, 0.3), trimMat);
  cap.position.y = ROOM.height - 0.41;

  p.add(base, baseTrim, shaft, capGold, cap);
  group.add(p);
}

function addFramedArtwork(group, x, y, z, rotY, variant, goldMat, trimMat) {
  const frameGroup = new THREE.Group();
  frameGroup.position.set(x, y, z);
  frameGroup.rotation.y = rotY;

  const w = 1.28;
  const h = 1.72;
  const border = 0.09;

  const tex = createFashionSketchTexture(variant);
  const art = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.65,
      metalness: 0.02,
    })
  );
  art.position.z = 0.035;

  const back = new THREE.Mesh(new THREE.BoxGeometry(w + border * 2, h + border * 2, 0.05), trimMat);
  back.castShadow = true;

  const top = new THREE.Mesh(new THREE.BoxGeometry(w + border * 2, border, 0.09), goldMat);
  top.position.set(0, h / 2 + border / 2, 0.03);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(w + border * 2, border, 0.09), goldMat);
  bot.position.set(0, -h / 2 - border / 2, 0.03);
  const left = new THREE.Mesh(new THREE.BoxGeometry(border, h, 0.09), goldMat);
  left.position.set(-w / 2 - border / 2, 0, 0.03);
  const right = new THREE.Mesh(new THREE.BoxGeometry(border, h, 0.09), goldMat);
  right.position.set(w / 2 + border / 2, 0, 0.03);

  frameGroup.add(back, art, top, bot, left, right);
  group.add(frameGroup);
}

function addArchedWindow(group, x, z, rotY, materials) {
  const win = new THREE.Group();
  win.position.set(x, 0, z);
  win.rotation.y = rotY;

  const w = 2.4;
  const h = 3.8;
  const sillY = 0.85;
  const archR = w / 2;

  // Bright daylight backdrop pane
  const rectPane = new THREE.Mesh(new THREE.PlaneGeometry(w, h - archR), materials.windowGlow);
  rectPane.position.set(0, sillY + (h - archR) / 2, 0.04);

  const archPane = new THREE.Mesh(
    new THREE.CircleGeometry(archR, 32, 0, Math.PI),
    materials.windowGlow
  );
  archPane.position.set(0, sillY + h - archR, 0.04);

  // Gold window frame & mullions
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.11, h - archR, 0.14), materials.champagneGold);
  frameL.position.set(-w / 2, sillY + (h - archR) / 2, 0.08);
  const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.11, h - archR, 0.14), materials.champagneGold);
  frameR.position.set(w / 2, sillY + (h - archR) / 2, 0.08);

  const archFrame = new THREE.Mesh(
    new THREE.TorusGeometry(archR, 0.06, 12, 36, Math.PI),
    materials.champagneGold
  );
  archFrame.position.set(0, sillY + h - archR, 0.08);

  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.34, 0.12, 0.28), materials.trimPearl);
  sill.position.set(0, sillY, 0.12);
  sill.receiveShadow = true;

  // Mullion grid
  const midV = new THREE.Mesh(new THREE.BoxGeometry(0.045, h, 0.08), materials.antiqueGold);
  midV.position.set(0, sillY + h / 2, 0.08);
  for (const my of [1.9, 3.0, 3.65]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, 0.08), materials.antiqueGold);
    bar.position.set(0, my, 0.08);
    win.add(bar);
  }

  // Sheer ivory curtains on each side
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, w + 1.05, 16),
    materials.champagneGold
  );
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, sillY + h + 0.18, 0.28);

  for (const side of [-1, 1]) {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), materials.champagneGold);
    finial.position.set(side * (w / 2 + 0.56), sillY + h + 0.18, 0.28);
    win.add(finial);

    for (let fold = 0; fold < 4; fold++) {
      const drape = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.16, sillY + h + 0.16, 12, 1, true),
        materials.sheerCurtain
      );
      drape.position.set(
        side * (w / 2 + 0.04 + fold * 0.14),
        (sillY + h + 0.16) / 2,
        0.26 + (fold % 2) * 0.045
      );
      drape.castShadow = false;
      drape.receiveShadow = true;
      win.add(drape);
    }
  }

  win.add(rectPane, archPane, frameL, frameR, archFrame, sill, midV, rod);
  group.add(win);
}

function addWallSconce(group, x, y, z, rotY, materials) {
  const s = new THREE.Group();
  s.position.set(x, y, z);
  s.rotation.y = rotY;

  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 20), materials.champagneGold);
  plate.rotation.x = Math.PI / 2;

  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.22, 10), materials.champagneGold);
  arm.rotation.x = Math.PI / 2;
  arm.position.set(0, -0.02, 0.11);

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.035, 0.07, 16), materials.champagneGold);
  cup.position.set(0, 0.02, 0.2);

  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 14), materials.warmBulb);
  bulb.position.set(0, 0.11, 0.2);

  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.135, 0.22, 18, 1, true),
    materials.sheerCurtain
  );
  shade.position.set(0, 0.16, 0.2);

  s.add(plate, arm, cup, bulb, shade);
  group.add(s);
}

export function buildArchitecture(materials) {
  const group = new THREE.Group();
  group.name = 'atelier-architecture';

  const { width, depth, height, halfW, halfD } = ROOM;

  // Polished Calacatta Marble Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), materials.marbleFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Circular Silk Carpet beneath central showcase platform
  const centerRug = new THREE.Mesh(new THREE.CircleGeometry(3.55, 64), materials.rugRound);
  centerRug.rotation.x = -Math.PI / 2;
  centerRug.position.set(0, 0.004, -0.3);
  centerRug.receiveShadow = true;
  group.add(centerRug);

  // Rectangular silk runner rugs along both side galleries
  for (const rx of [-5.6, 5.6]) {
    const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 8.2), materials.rugRect);
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(rx, 0.004, 0.1);
    runner.receiveShadow = true;
    group.add(runner);
  }

  // Walls
  const wallGeoNS = new THREE.PlaneGeometry(width, height);
  const wallGeoEW = new THREE.PlaneGeometry(depth, height);

  const backWall = new THREE.Mesh(wallGeoNS, materials.plasterWall);
  backWall.position.set(0, height / 2, -halfD);
  backWall.receiveShadow = true;
  group.add(backWall);

  const frontWall = new THREE.Mesh(wallGeoNS, materials.plasterWall);
  frontWall.position.set(0, height / 2, halfD);
  frontWall.rotation.y = Math.PI;
  frontWall.receiveShadow = true;
  group.add(frontWall);

  const leftWall = new THREE.Mesh(wallGeoEW, materials.plasterWall);
  leftWall.position.set(-halfW, height / 2, 0);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.receiveShadow = true;
  group.add(leftWall);

  const rightWall = new THREE.Mesh(wallGeoEW, materials.plasterWall);
  rightWall.position.set(halfW, height / 2, 0);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.receiveShadow = true;
  group.add(rightWall);

  // Baseboards + champagne gold lip + crown molding around all four walls
  const addWallTrim = (len, x, z, rotY) => {
    const trim = new THREE.Group();
    trim.position.set(x, 0, z);
    trim.rotation.y = rotY;

    const baseboard = new THREE.Mesh(new THREE.BoxGeometry(len, 0.34, 0.12), materials.trimPearl);
    baseboard.position.y = 0.17;
    baseboard.receiveShadow = true;

    const baseGold = new THREE.Mesh(new THREE.BoxGeometry(len, 0.04, 0.14), materials.champagneGold);
    baseGold.position.y = 0.34;

    const chairRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.07, 0.1), materials.trimPearl);
    chairRail.position.y = 1.25;

    const chairGold = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.12), materials.champagneGold);
    chairGold.position.y = 1.29;

    const crown = new THREE.Mesh(new THREE.BoxGeometry(len, 0.28, 0.28), materials.trimPearl);
    crown.position.y = height - 0.14;

    const crownGold = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.3), materials.champagneGold);
    crownGold.position.y = height - 0.29;

    trim.add(baseboard, baseGold, chairRail, chairGold, crown, crownGold);
    group.add(trim);
  };

  addWallTrim(width, 0, -halfD, 0);
  addWallTrim(width, 0, halfD, Math.PI);
  addWallTrim(depth, -halfW, 0, Math.PI / 2);
  addWallTrim(depth, halfW, 0, -Math.PI / 2);

  // Grand Back-Wall Feature Portal & "BEYOND THE RUNWAY" Plaque
  const portal = new THREE.Group();
  portal.position.set(0, 0, -halfD + 0.02);

  // Recessed cream arched alcove backdrop
  const archW = 4.2;
  const archH = 4.1;
  const doorBack = new THREE.Mesh(
    new THREE.PlaneGeometry(archW, archH - 1.2),
    new THREE.MeshStandardMaterial({ color: 0xeee5d7, roughness: 0.72, metalness: 0.04 })
  );
  doorBack.position.set(0, (archH - 1.2) / 2, 0.03);
  const doorArch = new THREE.Mesh(
    new THREE.CircleGeometry(archW / 2, 40, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xeee5d7, roughness: 0.72, metalness: 0.04 })
  );
  doorArch.position.set(0, archH - 1.2, 0.03);

  // Double couture showroom doors
  for (const side of [-1, 1]) {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.78, 3.25, 0.09), materials.trimPearl);
    leaf.position.set(side * 0.92, 1.625, 0.08);
    leaf.receiveShadow = true;

    const inner = new THREE.Mesh(new THREE.BoxGeometry(1.32, 2.55, 0.04), materials.champagneGold);
    inner.position.set(side * 0.92, 1.625, 0.115);

    const innerCream = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.45, 0.05), materials.plasterWall);
    innerCream.position.set(side * 0.92, 1.625, 0.125);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 12), materials.champagneGold);
    handle.position.set(side * 0.18, 1.48, 0.19);

    portal.add(leaf, inner, innerCream, handle);
  }

  // Ornate arch surround frame
  const portalArch = new THREE.Mesh(
    new THREE.TorusGeometry(archW / 2, 0.11, 14, 48, Math.PI),
    materials.champagneGold
  );
  portalArch.position.set(0, archH - 1.2, 0.12);

  for (const side of [-1, 1]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.18, archH - 1.2, 0.22), materials.champagneGold);
    jamb.position.set(side * (archW / 2), (archH - 1.2) / 2, 0.11);
    portal.add(jamb);
  }

  // Gold-framed signage plaque above the archway
  const signFrame = new THREE.Mesh(new THREE.BoxGeometry(4.65, 1.18, 0.08), materials.champagneGold);
  signFrame.position.set(0, 5.58, 0.08);
  const signFace = new THREE.Mesh(new THREE.PlaneGeometry(4.42, 0.98), materials.atelierSign);
  signFace.position.set(0, 5.58, 0.13);

  portal.add(doorBack, doorArch, portalArch, signFrame, signFace);
  group.add(portal);

  // Fluted pilasters framing all walls
  for (const px of [-7.8, -3.15, 3.15, 7.8]) {
    addPilaster(group, px, -halfD + 0.06, 0, materials.trimPearl, materials.champagneGold);
  }
  for (const px of [-6.0, 0, 6.0]) {
    addPilaster(group, px, halfD - 0.06, Math.PI, materials.trimPearl, materials.champagneGold);
  }
  for (const pz of [-5.8, -1.9, 1.9, 5.8]) {
    addPilaster(group, -halfW + 0.06, pz, Math.PI / 2, materials.trimPearl, materials.champagneGold);
    addPilaster(group, halfW - 0.06, pz, -Math.PI / 2, materials.trimPearl, materials.champagneGold);
  }

  // Tall Arched French Windows on the Left Wall letting in golden daylight
  addArchedWindow(group, -halfW + 0.01, -3.85, Math.PI / 2, materials);
  addArchedWindow(group, -halfW + 0.01, 0, Math.PI / 2, materials);
  addArchedWindow(group, -halfW + 0.01, 3.85, Math.PI / 2, materials);

  // Subtle volumetric warm sunlight shafts angled in from left windows
  const shaftMat = new THREE.MeshBasicMaterial({
    color: 0xffefd0,
    transparent: true,
    opacity: 0.055,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  for (const sz of [-3.85, 0, 3.85]) {
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 6.8), shaftMat);
    shaft.position.set(-halfW + 2.6, 2.5, sz);
    shaft.rotation.order = 'YXZ';
    shaft.rotation.y = Math.PI / 2;
    shaft.rotation.x = 0.72;
    group.add(shaft);
  }

  // Wainscoting panels on back & front walls
  for (const px of [-5.45, 5.45]) {
    addWainscotingPanel(group, px, 0.78, -halfD + 0.03, 3.8, 0.64, 0, materials.trimPearl, materials.champagneGold);
    addWainscotingPanel(group, px, 3.4, -halfD + 0.03, 3.8, 3.7, 0, materials.trimPearl, materials.champagneGold);
  }
  for (const px of [-3.0, 3.0]) {
    addWainscotingPanel(group, px, 0.78, halfD - 0.03, 4.8, 0.64, Math.PI, materials.trimPearl, materials.champagneGold);
    addWainscotingPanel(group, px, 3.4, halfD - 0.03, 4.8, 3.7, Math.PI, materials.trimPearl, materials.champagneGold);
  }
  for (const pz of [-3.85, 0, 3.85]) {
    addWainscotingPanel(group, halfW - 0.03, 0.78, pz, 2.9, 0.64, -Math.PI / 2, materials.trimPearl, materials.champagneGold);
  }

  // Framed Fashion Croquis Artworks
  addFramedArtwork(group, -2.95, 3.25, halfD - 0.06, Math.PI, 0, materials.champagneGold, materials.trimPearl);
  addFramedArtwork(group, 2.95, 3.25, halfD - 0.06, Math.PI, 1, materials.champagneGold, materials.trimPearl);
  addFramedArtwork(group, -5.45, 3.25, -halfD + 0.06, 0, 2, materials.champagneGold, materials.trimPearl);
  addFramedArtwork(group, halfW - 0.06, 3.25, 0, -Math.PI / 2, 3, materials.champagneGold, materials.trimPearl);

  // Wall Sconces flanking mirrors & doorway
  addWallSconce(group, -2.45, 3.15, -halfD + 0.06, 0, materials);
  addWallSconce(group, 2.45, 3.15, -halfD + 0.06, 0, materials);
  addWallSconce(group, halfW - 0.06, 3.15, -1.9, -Math.PI / 2, materials);
  addWallSconce(group, halfW - 0.06, 3.15, 1.9, -Math.PI / 2, materials);

  // Coffered Pearl-White Ceiling with Champagne Gold Trim
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), materials.ceilingPearl);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = height;
  ceiling.receiveShadow = true;
  group.add(ceiling);

  for (const bz of [-4.2, 0, 4.2]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(width, 0.24, 0.34), materials.trimPearl);
    beam.position.set(0, height - 0.12, bz);
    group.add(beam);
    const beamGold = new THREE.Mesh(new THREE.BoxGeometry(width, 0.04, 0.38), materials.champagneGold);
    beamGold.position.set(0, height - 0.25, bz);
    group.add(beamGold);
  }
  for (const bx of [-5.2, 5.2]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, depth), materials.trimPearl);
    beam.position.set(bx, height - 0.12, 0);
    group.add(beam);
    const beamGold = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, depth), materials.champagneGold);
    beamGold.position.set(bx, height - 0.25, 0);
    group.add(beamGold);
  }

  // Ornate central ceiling medallion above main chandelier
  const medallionOuter = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.075, 14, 48),
    materials.champagneGold
  );
  medallionOuter.rotation.x = Math.PI / 2;
  medallionOuter.position.set(0, height - 0.05, -0.3);
  const medallionDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.48, 0.09, 48),
    materials.trimPearl
  );
  medallionDisc.position.set(0, height - 0.04, -0.3);
  const medallionInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.045, 12, 40),
    materials.champagneGold
  );
  medallionInner.rotation.x = Math.PI / 2;
  medallionInner.position.set(0, height - 0.08, -0.3);
  group.add(medallionOuter, medallionDisc, medallionInner);

  // Recessed warm ceiling downlights
  const lightPositions = [
    [-6.8, -5.0],
    [-6.8, 0],
    [-6.8, 5.0],
    [6.8, -5.0],
    [6.8, 0],
    [6.8, 5.0],
    [-2.8, -4.8],
    [2.8, -4.8],
    [-2.8, 4.8],
    [2.8, 4.8],
  ];
  for (const [lx, lz] of lightPositions) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.024, 10, 24), materials.champagneGold);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(lx, height - 0.015, lz);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.125, 24), materials.warmBulb);
    disc.rotation.x = Math.PI / 2;
    disc.position.set(lx, height - 0.02, lz);
    group.add(ring, disc);
  }

  return group;
}
