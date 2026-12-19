import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SpatialCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const reduced = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    let renderer = null;
    let frameId = 0;

    try {
      const probe = document.createElement("canvas");
      const canWebGL = Boolean(window.WebGLRenderingContext && (probe.getContext("webgl2") || probe.getContext("webgl")));
      if (!canWebGL) return undefined;

      const w = Math.max(240, el.clientWidth || 360);
      const h = Math.max(240, el.clientHeight || 320);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const aspect = w / h;
      const d = 2.65;
      const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 40);
      camera.position.set(5.2, 4.4, 5.8);
      camera.lookAt(0, 0, 0);

      scene.add(new THREE.AmbientLight(0xdbeafe, 0.8));
      const cyanLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
      cyanLight.position.set(5, 7, 6);
      scene.add(cyanLight);
      const violetLight = new THREE.PointLight(0xa78bfa, 1.6, 16);
      violetLight.position.set(-4, -2, 3);
      scene.add(violetLight);

      const rig = new THREE.Group();
      scene.add(rig);

      // Central spatial Bento polyhedral core
      const coreMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.02, 1),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.28,
          roughness: 0.25,
          metalness: 0.55,
          flatShading: true,
        })
      );
      rig.add(coreMesh);

      const wireFrame = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.06, 1),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.48 })
      );
      rig.add(wireFrame);

      // Twin tilted orbital rings representing AI/ML & Docker ecosystems
      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(1.68, 0.022, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
      );
      ringA.rotation.x = Math.PI * 0.36;
      ringA.rotation.y = Math.PI * 0.14;
      rig.add(ringA);

      const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(2.02, 0.018, 10, 52),
        new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.52 })
      );
      ringB.rotation.x = -Math.PI * 0.28;
      ringB.rotation.z = Math.PI * 0.22;
      rig.add(ringB);

      // 4 floating architectural Bento cubes orbiting on ring radii
      const nodeColors = [0x38bdf8, 0x34d399, 0xa78bfa, 0xf59e0b];
      const satellites = nodeColors.map((hex, i) => {
        const sat = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.24, 0.24),
          new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.5, roughness: 0.25 })
        );
        rig.add(sat);
        return { mesh: sat, phase: (i * Math.PI) / 2, radius: i % 2 === 0 ? 1.68 : 2.02, speed: 0.55 + i * 0.12 };
      });

      let aimX = 0;
      let aimY = 0;
      const onPointerMove = (ev) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        aimX = ((ev.clientX - rect.left) / rect.width - 0.5) * 0.55;
        aimY = ((ev.clientY - rect.top) / rect.height - 0.5) * 0.45;
      };
      el.addEventListener("pointermove", onPointerMove);

      const handleResize = () => {
        if (!el || !renderer) return;
        const nw = Math.max(240, el.clientWidth);
        const nh = Math.max(240, el.clientHeight);
        const na = nw / nh;
        camera.left = -d * na;
        camera.right = d * na;
        camera.top = d;
        camera.bottom = -d;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      const ro = window.ResizeObserver ? new ResizeObserver(handleResize) : null;
      ro?.observe(el);
      window.addEventListener("resize", handleResize);

      const drawFrame = (ts) => {
        const t = ts * 0.001;
        rig.rotation.y += (t * 0.24 + aimX - rig.rotation.y) * 0.06;
        rig.rotation.x += (aimY - rig.rotation.x) * 0.06;
        coreMesh.rotation.y = t * 0.18;
        wireFrame.rotation.y = -t * 0.12;
        ringA.rotation.z = t * 0.22;
        ringB.rotation.z = -t * 0.18;

        satellites.forEach((s, idx) => {
          const ang = t * s.speed + s.phase;
          s.mesh.position.set(
            Math.cos(ang) * s.radius,
            Math.sin(ang * 1.3 + idx) * 0.55,
            Math.sin(ang) * s.radius
          );
          s.mesh.rotation.x = t * 0.9;
          s.mesh.rotation.y = t * 0.7;
        });

        renderer.render(scene, camera);
      };

      const loop = (ts) => {
        drawFrame(ts);
        if (!reduced) {
          frameId = requestAnimationFrame(loop);
        }
      };
      frameId = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(frameId);
        ro?.disconnect();
        window.removeEventListener("resize", handleResize);
        el.removeEventListener("pointermove", onPointerMove);
        if (renderer?.domElement?.parentNode === el) {
          el.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={hostRef} className="spatial-canvas-host" aria-label="Interactive 3D architectural sphere" />;
}
