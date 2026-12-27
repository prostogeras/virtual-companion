import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function box(w, h, d, color, x, y, z, material = {}) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.82, ...material })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export default function RoomScene() {
  const host = useRef(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#171323');
    scene.fog = new THREE.Fog('#171323', 13, 27);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 5.2, 13.8);
    camera.lookAt(0, 2.3, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    node.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight('#d9c9ff', '#33233e', 2.0));
    const moon = new THREE.DirectionalLight('#c6b7ff', 2.1);
    moon.position.set(-5, 9, 7);
    moon.castShadow = true;
    scene.add(moon);
    const pinkLight = new THREE.PointLight('#f46bc9', 34, 12);
    pinkLight.position.set(4, 3.2, -2);
    scene.add(pinkLight);
    const blueLight = new THREE.PointLight('#7d8cff', 22, 10);
    blueLight.position.set(-4, 3, -1);
    scene.add(blueLight);

    // Room shell
    scene.add(box(13, .25, 10, '#59466a', 0, -.13, 0));
    scene.add(box(13, 7, .25, '#392c4e', 0, 3.35, -4.9));
    scene.add(box(.25, 7, 10, '#30253f', -6.5, 3.35, 0));
    scene.add(box(.25, 7, 10, '#30253f', 6.5, 3.35, 0));

    // Large night window and glowing city
    scene.add(box(4.5, 3.15, .12, '#a78bb6', 2.45, 4.05, -4.68));
    scene.add(box(4.18, 2.83, .08, '#202444', 2.45, 4.05, -4.57, { emissive: '#25294d', emissiveIntensity: .45 }));
    for (let i = 0; i < 7; i++) {
      const h = 1.0 + ((i * 7) % 5) * .32;
      const b = box(.42, h, .09, i % 2 ? '#373451' : '#51405d', .65 + i * .58, 2.75 + h / 2, -4.48);
      scene.add(b);
      for (let j = 0; j < Math.floor(h * 2); j++) {
        const light = new THREE.Mesh(new THREE.BoxGeometry(.045, .055, .025), new THREE.MeshBasicMaterial({ color: j % 2 ? '#e5a5d6' : '#9da8e9' }));
        light.position.set(.65 + i * .58, 2.95 + j * .22, -4.41);
        scene.add(light);
      }
    }
    scene.add(box(.09, 3.15, .18, '#b996c0', .2, 4.05, -4.42));
    scene.add(box(.09, 3.15, .18, '#b996c0', 4.7, 4.05, -4.42));
    scene.add(box(4.6, .1, .18, '#b996c0', 2.45, 5.62, -4.42));
    scene.add(box(4.6, .1, .18, '#b996c0', 2.45, 2.48, -4.42));
    scene.add(box(.08, 3.0, .18, '#8e719f', 2.45, 4.05, -4.4));

    // Bed in the foreground
    scene.add(box(5.2, .55, 3.0, '#765879', 1.7, .45, 2.25));
    scene.add(box(5.25, .22, 3.05, '#d39bc9', 1.7, .82, 2.25));
    scene.add(box(5.2, .5, .25, '#9c759f', 1.7, 1.12, 3.65));
    scene.add(box(1.6, .28, 1.15, '#f0c4e5', -.05, 1.02, 2.85));
    scene.add(box(1.6, .28, 1.15, '#c6b3e8', 3.25, 1.02, 2.85));

    // Desk, CRT computer and chair
    scene.add(box(3.35, .18, 1.05, '#9a719d', -3.55, 2.2, -1.5));
    scene.add(box(.16, 2.0, .16, '#795b7e', -4.9, 1.15, -1.5));
    scene.add(box(.16, 2.0, .16, '#795b7e', -2.2, 1.15, -1.5));
    scene.add(box(1.45, 1.12, .72, '#292638', -3.5, 2.88, -1.9));
    scene.add(box(1.18, .83, .08, '#8a8fc2', -3.5, 2.93, -1.5, { emissive: '#7774bf', emissiveIntensity: .55 }));
    scene.add(box(.34, .18, .08, '#d8b2df', -3.5, 2.45, -1.48));
    scene.add(box(.82, .08, .38, '#b99bc8', -3.45, 2.31, -.95));
    scene.add(box(.95, .18, .85, '#5e466b', -3.5, .95, -.75));
    scene.add(box(.16, 1.0, .16, '#5e466b', -3.5, .55, -.75));

    // Shelves and decor
    scene.add(box(3.1, .12, .42, '#a77ba4', -3.55, 4.4, -4.48));
    for (let i = 0; i < 5; i++) scene.add(box(.22, .45 + (i % 2) * .2, .25, ['#c5a1d1','#8c82bd','#d48ebd'][i % 3], -4.7 + i * .48, 4.68, -4.2));
    scene.add(box(.7, .85, .55, '#312a3b', -5.15, 3.55, -4.2));
    scene.add(box(.55, .66, .05, '#8e7ac1', -5.15, 3.58, -3.9, { emissive: '#8e7ac1', emissiveIntensity: .6 }));

    // Lava lamp
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(.22, .28, .12, 8), new THREE.MeshStandardMaterial({ color: '#b98bbd', metalness: .45 }));
    lampBase.position.set(5.2, 2.7, -3.6); scene.add(lampBase);
    const lava = new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, .95, 8), new THREE.MeshStandardMaterial({ color: '#ec72c7', emissive: '#d936a9', emissiveIntensity: 1.1, transparent: true, opacity: .8 }));
    lava.position.set(5.2, 3.2, -3.6); scene.add(lava);
    const lampGlow = new THREE.PointLight('#ff6ecf', 16, 4); lampGlow.position.set(5.2, 3.2, -3.2); scene.add(lampGlow);

    // Plant with low-poly leaves
    scene.add(box(.65, .55, .65, '#986d9b', -5.2, .3, 2.1));
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(.18, 1.1, 5), new THREE.MeshStandardMaterial({ color: i % 2 ? '#658b83' : '#86a18d', roughness: 1 }));
      leaf.position.set(-5.2 + Math.sin(i * 1.1) * .3, .95 + (i % 3) * .12, 2.1 + Math.cos(i * 1.1) * .2);
      leaf.rotation.z = (i - 2.5) * .22; scene.add(leaf);
    }

    // Character model v2: separate low-poly body parts for future posing.
    const girl = new THREE.Group();
    girl.name = 'CompanionCharacter';
    girl.position.set(1.2, 1.02, .25);
    girl.scale.setScalar(1.08);

    const mat = (color, roughness = .9, extra = {}) =>
      new THREE.MeshStandardMaterial({ color, roughness, ...extra });
    const skin = mat('#efc0ad');
    const skinShadow = mat('#d99b91');
    const hair = mat('#542333');
    const hairLight = mat('#743044');
    const hairDark = mat('#351c2b');
    const sweater = mat('#642b43');
    const sweaterLight = mat('#813c55');
    const denim = mat('#39445f');
    const denimLight = mat('#68718d');
    const sock = mat('#c8b9c9');
    const boot = mat('#211f2b', .62);
    const metal = mat('#c7c5d8', .35, { metalness: .7 });
    const eye = mat('#211a2c', .45);
    const iris = mat('#72516c', .4);
    const white = mat('#f4dce4', .45);
    const starMat = mat('#e9a5c9', .45, { emissive: '#6f294d', emissiveIntensity: .18 });

    const addMesh = (parent, geometry, material, position, scale, rotation) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      if (scale) mesh.scale.set(...scale);
      if (rotation) mesh.rotation.set(...rotation);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const ellipsoid = (parent, material, position, scale, segments = 8) =>
      addMesh(parent, new THREE.SphereGeometry(1, segments, Math.max(6, segments - 2)), material, position, scale);
    const limb = (parent, material, a, b, radiusA, radiusB = radiusA, segments = 7) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      const direction = new THREE.Vector3().subVectors(B, A);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusB, radiusA, direction.length(), segments), material);
      mesh.position.copy(A).add(B).multiplyScalar(.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
      ellipsoid(parent, material, a, [radiusA, radiusA, radiusA], segments);
      ellipsoid(parent, material, b, [radiusB, radiusB, radiusB], segments);
      return mesh;
    };

    // Seated silhouette: torso, short skirt, bent legs and chunky shoes.
    ellipsoid(girl, sweater, [0, 1.27, 0], [.62, .68, .39], 9);
    ellipsoid(girl, sweaterLight, [0, 1.62, .015], [.56, .31, .37], 8);
    // Off-shoulder neckline and collarbone.
    ellipsoid(girl, skin, [0, 1.82, .02], [.48, .17, .34], 9);
    limb(girl, skin, [-.43,1.76,.04], [.43,1.76,.04], .09, .09, 7);
    // Skirt and belt.
    addMesh(girl, new THREE.CylinderGeometry(.48,.62,.48,8,1), denim, [0,.91,.01], [1,1,.85]);
    addMesh(girl, new THREE.CylinderGeometry(.49,.49,.09,8), denimLight, [0,1.17,.01]);
    addMesh(girl, new THREE.BoxGeometry(.12,.09,.07), metal, [0,1.17,.39]);
    for (let i=0;i<3;i++) {
      limb(girl, denimLight, [-.37+i*.34,.9,.28], [-.37+i*.34,.78,.3], .012,.012,5);
    }
    // Thighs bent toward the viewer, calves hanging over the bed edge.
    limb(girl, skin, [-.28,.82,.05], [-.39,.68,.67], .19,.17,8);
    limb(girl, skin, [.28,.82,.05], [.39,.68,.67], .19,.17,8);
    limb(girl, skin, [-.39,.68,.67], [-.42,.18,.88], .145,.13,8);
    limb(girl, skin, [.39,.68,.67], [.42,.18,.88], .145,.13,8);
    // Ribbed leg warmers.
    for (const side of [-1,1]) {
      const x=side*.42;
      addMesh(girl,new THREE.CylinderGeometry(.155,.14,.42,8,1),sock,[x,.28,.88]);
      for(let r=0;r<4;r++) {
        const band=addMesh(girl,new THREE.TorusGeometry(.145-r*.004,.018,4,8),sock,[x,.12+r*.095,.88]);
        band.rotation.x=Math.PI/2;
      }
      // Platform boots, toe points toward camera.
      ellipsoid(girl,boot,[x,.075,1.12],[.22,.13,.34],7);
      addMesh(girl,new THREE.BoxGeometry(.43,.11,.58),boot,[x,.015,1.1]);
      addMesh(girl,new THREE.BoxGeometry(.4,.055,.54),mat('#494052'),[x,.08,1.1]);
    }

    // Arms: oversized sweater sleeves, hands near knees.
    limb(girl,sweater,[-.48,1.63,0],[-.68,1.28,.25],.16,.13,8);
    limb(girl,sweater,[-.68,1.28,.25],[-.46,1.02,.52],.13,.105,8);
    limb(girl,sweater,[.48,1.63,0],[.68,1.28,.25],.16,.13,8);
    limb(girl,sweater,[.68,1.28,.25],[.46,1.02,.52],.13,.105,8);
    ellipsoid(girl,skin,[-.46,.89,.58],[.12,.1,.13],7);
    ellipsoid(girl,skin,[.46,.89,.58],[.12,.1,.13],7);
    // Star patches on sleeves.
    for (const side of [-1,1]) {
      const star=addMesh(girl,new THREE.OctahedronGeometry(.12,0),starMat,[side*.67,1.34,.39],[1,.85,.25]);
      star.rotation.z=.35*side;
      const tiny=addMesh(girl,new THREE.OctahedronGeometry(.07,0),starMat,[side*.55,1.53,.31],[1,.9,.25]);
    }

    // Neck and face, with deliberately readable PS1 facial features.
    addMesh(girl,new THREE.CylinderGeometry(.16,.18,.28,7),skin,[0,1.92,0]);
    const head = new THREE.Group();
    head.name='Head';
    head.position.set(0,2.38,.015);
    girl.add(head);
    ellipsoid(head,skin,[0,0,0],[.45,.55,.405],10);
    // Jaw and ears.
    ellipsoid(head,skin,[-.46,-.04,0],[.1,.16,.12],7);
    ellipsoid(head,skin,[.46,-.04,0],[.1,.16,.12],7);
    // Large fringe cap and side locks.
    ellipsoid(head,hair,[0,.24,-.055],[.48,.43,.43],9);
    ellipsoid(head,hairLight,[-.16,.22,.29],[.3,.22,.2],7);
    ellipsoid(head,hairDark,[.18,.22,.29],[.29,.2,.18],7);
    for(let i=0;i<5;i++){
      const bang=ellipsoid(head,i%2?hairLight:hair,[ -.34+i*.17,.03+Math.abs(2-i)*.025,.36],[.12,.28,.12],7);
      bang.rotation.z=(i-2)*-.16;
    }
    // Long face-framing strands.
    for(const side of [-1,1]){
      limb(head,hair, [side*.39,.05,.05],[side*.48,-.42,.13],.13,.075,7);
      limb(head,hairLight,[side*.46,-.32,.13],[side*.38,-.62,.12],.075,.035,7);
      // Twin buns, built from clustered low-poly lobes.
      ellipsoid(head,hair,[side*.45,.48,-.02],[.22,.21,.22],7);
      ellipsoid(head,hairLight,[side*.51,.51,.02],[.13,.14,.14],7);
      // Silver hair clips.
      const clip=addMesh(head,new THREE.BoxGeometry(.22,.045,.035),metal,[side*-.13,.22,.44]);
      clip.rotation.z=-.22;
    }
    // Eyes with eyeliner, irises and tiny highlights.
    for(const side of [-1,1]){
      const x=side*.19;
      ellipsoid(head,hairDark,[x,-.045,.395],[.145,.075,.045],7);
      ellipsoid(head,white,[x,-.055,.43],[.105,.052,.025],7);
      ellipsoid(head,iris,[x,-.055,.452],[.052,.052,.018],7);
      ellipsoid(head,eye,[x,-.052,.466],[.025,.043,.012],6);
      ellipsoid(head,white,[x-.018,-.028,.48],[.014,.014,.008],5);
      // Eyebrow.
      const brow=addMesh(head,new THREE.BoxGeometry(.18,.025,.025),hairDark,[x,.075,.42]);
      brow.rotation.z=side*.12;
    }
    // Nose, subtle mouth and cheek blush.
    ellipsoid(head,skinShadow,[0,-.17,.43],[.035,.045,.025],6);
    addMesh(head,new THREE.BoxGeometry(.12,.018,.025),hairDark,[0,-.29,.421]);
    for(const side of [-1,1]) ellipsoid(head,mat('#d98d9d',.8,{transparent:true,opacity:.48}),[side*.29,-.18,.36],[.09,.045,.018],7);
    // Choker and heart pendant.
    addMesh(girl,new THREE.TorusGeometry(.19,.035,5,10),hairDark,[0,1.99,.25],[1,1,.7],[Math.PI/2,0,0]);
    const pendant=addMesh(girl,new THREE.OctahedronGeometry(.12,0),starMat,[0,1.82,.38],[1,1,.55]);
    pendant.rotation.z=Math.PI/4;
    // Small hoop earrings.
    for(const side of [-1,1]){
      const hoop=addMesh(head,new THREE.TorusGeometry(.09,.018,5,9),metal,[side*.49,-.18,.06]);
      hoop.rotation.x=Math.PI/2;
    }
    // Hair tufts behind the buns add silhouette detail.
    for(let i=0;i<4;i++){
      const tuft=ellipsoid(head,i%2?hairLight:hair,[Math.cos(i*1.6)*.5,.4+Math.sin(i*1.6)*.16,-.18],[.16,.13,.3],6);
      tuft.rotation.z=i*.55;
    }
    scene.add(girl);

    // Floating dust / stars
    const dustGeo = new THREE.BufferGeometry();
    const dust = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) { dust[i*3] = (Math.random()-.5)*12; dust[i*3+1] = Math.random()*6; dust[i*3+2] = (Math.random()-.5)*8; }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dust,3));
    const dustPoints = new THREE.Points(dustGeo, new THREE.PointsMaterial({color:'#e9c6ef',size:.025,transparent:true,opacity:.55}));
    scene.add(dustPoints);

    const resize = () => {
      const w = node.clientWidth, h = node.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.position.x = w < 700 ? .6 : 0;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      girl.position.y = 1.05 + Math.sin(performance.now() * .0012) * .035;
      girl.rotation.y = Math.sin(performance.now() * .00045) * .045;
      dustPoints.rotation.y += .00025;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      node.removeChild(renderer.domElement);
      scene.traverse(obj => { if (obj.geometry) obj.geometry.dispose(); if (obj.material) { if (Array.isArray(obj.material)) obj.material.forEach(m=>m.dispose()); else obj.material.dispose(); } });
    };
  }, []);

  return <div className="scene" ref={host} aria-label="Трёхмерная комната Virtual Companion" />;
}