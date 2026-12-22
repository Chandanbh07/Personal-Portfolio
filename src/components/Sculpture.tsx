import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

function createSculpture() {
  const pieces: THREE.BufferGeometry[] = [];
  const layers = 43;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const radius = .68 + 1.02 * Math.pow(Math.sin(Math.PI * t), .65);
    const phase = t * 2.5;
    const outline: THREE.Vector2[] = [];
    const opening: THREE.Vector2[] = [];
    for (let j = 0; j < 72; j++) {
      const a = j / 72 * Math.PI * 2;
      const r = radius * (1 + .20 * Math.cos(3 * a + phase) + .09 * Math.sin(2 * a - phase));
      const shift = .44 * Math.sin(t * Math.PI * 2);
      outline.push(new THREE.Vector2(Math.cos(a) * r + shift, Math.sin(a) * r * .82));
      opening.push(new THREE.Vector2(Math.cos(a) * radius * .43 + shift, Math.sin(a) * radius * .34));
    }
    const shape = new THREE.Shape(outline);
    shape.holes.push(new THREE.Path(opening.reverse()));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: .025, bevelEnabled: true, bevelThickness: .006, bevelSize: .008, bevelSegments: 1, curveSegments: 1,
    });
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, (t - .5) * 3.45, .25 * Math.cos(t * Math.PI * 2));
    pieces.push(geometry);
  }
  const merged = mergeGeometries(pieces);
  pieces.forEach(piece => piece.dispose());
  return merged;
}

export default function Sculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .95;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
    camera.position.set(5.0, 2.7, 7.6);
    camera.lookAt(0, 0, 0);
    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environmentTarget = pmrem.fromScene(environment, .04);
    scene.environment = environmentTarget.texture;
    environment.dispose();
    pmrem.dispose();

    const geometry = createSculpture();
    const material = new THREE.MeshStandardMaterial({ color: 0xa8784f, metalness: .88, roughness: .29, envMapIntensity: 1.05 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = -.19;
    const group = new THREE.Group();
    group.add(mesh);
    scene.add(group);
    scene.add(new THREE.HemisphereLight(0xead8c4, 0x24180f, .7));
    const key = new THREE.DirectionalLight(0xffdec0, 2.0);
    key.position.set(3, 5, 4);
    const rim = new THREE.DirectionalLight(0xdde8ff, 1.4);
    rim.position.set(-5, 2, -2);
    scene.add(key, rim);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let contextLost = false;
    function draw() {
      renderer.render(scene, camera);
    }
    function resize() {
      const width = element!.clientWidth || 1;
      const height = element!.clientHeight || 1;
      camera.aspect = width / height;
      camera.position.set(5.0, 2.7, 7.6);
      if (camera.aspect < .95) camera.position.multiplyScalar(.95 / camera.aspect);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (!contextLost) draw();
    }
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, .05) : 0;
      last = now;
      elapsed += dt;
      group.rotation.y = elapsed * .18;
      group.position.y = Math.sin(elapsed * .75) * .075;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function updatePlayback() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (!contextLost && !reduced.matches && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function loss(event: Event) {
      event.preventDefault();
      contextLost = true;
      setReady(false);
      updatePlayback();
    }
    function restore() {
      contextLost = false;
      resize();
      setReady(true);
      updatePlayback();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(element);
    reduced.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    renderer.domElement.addEventListener("webglcontextlost", loss);
    renderer.domElement.addEventListener("webglcontextrestored", restore);
    resize();
    setReady(true);
    updatePlayback();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      renderer.domElement.removeEventListener("webglcontextlost", loss);
      renderer.domElement.removeEventListener("webglcontextrestored", restore);
      geometry.dispose();
      material.dispose();
      environmentTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="sculpture-stage" aria-hidden="true">
      <div className={`sculpture-fallback ${ready ? "opacity-0" : "opacity-100"}`} />
      <div ref={host} className={`sculpture-canvas ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
