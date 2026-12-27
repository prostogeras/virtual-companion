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

    // Character placeholder: a designed low-poly bust, kept separate for later rigging.
    const girl = new THREE.Group();
    girl.position.set(1.2, 1.05, .25);
    const skin = new THREE.MeshStandardMaterial({ color: '#efc1ae', roughness: .9 });
    const hair = new THREE.MeshStandardMaterial({ color: '#69404a', roughness: 1 });
    const sweater = new THREE.MeshStandardMaterial({ color: '#77556f', roughness: 1 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.72, .9, 4, 8), sweater);
    torso.position.y = .8; torso.scale.set(1.15, 1, .72); girl.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.72, 10, 8), skin);
    head.position.set(0, 2.05, .02); head.scale.set(.82, 1.05, .76); girl.add(head);
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(.79, 9, 7, 0, Math.PI * 2, 0, Math.PI * .65), hair);
    hairCap.position.set(0, 2.25, -.06); hairCap.scale.set(1.02, 1.1, .95); girl.add(hairCap);
    const fringe = new THREE.Mesh(new THREE.SphereGeometry(.55, 8, 6), hair);
    fringe.position.set(-.2, 2.52, .47); fringe.scale.set(1.25, .42, .4); fringe.rotation.z = -.25; girl.add(fringe);
    const eyeMat = new THREE.MeshBasicMaterial({ color: '#30202e' });
    [-.25,.25].forEach(x => { const eye = new THREE.Mesh(new THREE.SphereGeometry(.055, 6, 5), eyeMat); eye.position.set(x, 2.12, .67); eye.scale.set(1,.7,.5); girl.add(eye); });
    const bunGeo = new THREE.SphereGeometry(.25, 7, 6);
    [-.67,.67].forEach((x,i) => { const bun = new THREE.Mesh(bunGeo, hair); bun.position.set(x, 2.72, -.05); girl.add(bun); const clip = box(.2,.055,.05,'#c7c7d9',1,1,1); clip.position.set(x,2.77,.16); girl.add(clip); });
    const heart = new THREE.Mesh(new THREE.OctahedronGeometry(.13,0), new THREE.MeshStandardMaterial({color:'#e7b5dc',metalness:.4,roughness:.4}));
    heart.position.set(0,1.42,.58); girl.add(heart);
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