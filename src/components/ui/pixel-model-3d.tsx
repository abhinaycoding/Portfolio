"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export interface PixelModel3DProps {
  /** Path to a `.glb` / `.gltf` 3D model in `public/` (e.g. `/model.glb`). */
  modelSrc?: string;
  /** Fallback portrait image if `modelSrc` is not yet provided or fails to load. */
  fallbackImageSrc?: string;
  /** Pixel block size in CSS pixels. Default 4. */
  pixelSize?: number;
  /** Continuous Y-axis rotation speed in radians/sec. Default 0.7. */
  spinSpeed?: number;
  /** Pause continuous rotation (e.g. prefers-reduced-motion). */
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Renders a continuously spinning 3D model (`.glb`) or layered 3D portrait fallback
 * with a crisp retro pixel-art render target and transparent background.
 */
export function PixelModel3D({
  modelSrc,
  fallbackImageSrc = "/portrait.png",
  pixelSize = 4,
  spinSpeed = 0.7,
  reducedMotion = false,
  className = "",
}: PixelModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let rafId = 0;
    let inView = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.15, 4.4);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Warm notebook lighting
    const hemi = new THREE.HemisphereLight(0xfaf6ee, 0x8a755e, 1.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.1);
    keyLight.position.set(2.5, 3.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd6dcdf, 0.85);
    rimLight.position.set(-3, 1.5, -2.5);
    scene.add(rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const disposables: { dispose: () => void }[] = [];

    const buildFallbackPortrait = (imgSrc: string) => {
      const loader = new THREE.TextureLoader();
      loader.load(imgSrc, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.NearestFilter;
        tex.magFilter = THREE.NearestFilter;
        tex.generateMipmaps = false;
        disposables.push(tex);

        const img = tex.image as HTMLImageElement | undefined;
        const aspect = img && img.width && img.height ? img.width / img.height : 0.75;
        const h = 2.45;
        const w = h * aspect;

        // Front textured portrait
        const frontGeo = new THREE.PlaneGeometry(w, h);
        const frontMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.15,
          side: THREE.FrontSide,
        });
        const frontMesh = new THREE.Mesh(frontGeo, frontMat);
        frontMesh.position.z = 0.04;
        pivot.add(frontMesh);
        disposables.push(frontGeo, frontMat);

        // Layered ink-silhouette depth slices for 3D thickness when rotating
        const sliceMat = new THREE.MeshBasicMaterial({
          map: tex,
          color: 0x3b332b,
          transparent: true,
          alphaTest: 0.25,
          side: THREE.DoubleSide,
        });
        disposables.push(sliceMat);

        const slices = 5;
        for (let i = 1; i <= slices; i++) {
          const z = 0.04 - i * 0.016;
          const slice = new THREE.Mesh(frontGeo, sliceMat);
          slice.position.z = z;
          pivot.add(slice);
        }

        // Back-facing mirrored monochrome portrait so 360° roll has no empty face
        const backGeo = new THREE.PlaneGeometry(w, h);
        const backMat = new THREE.MeshBasicMaterial({
          map: tex,
          color: 0x4b433a,
          transparent: true,
          alphaTest: 0.15,
          side: THREE.BackSide,
        });
        const backMesh = new THREE.Mesh(backGeo, backMat);
        backMesh.position.z = -0.045;
        pivot.add(backMesh);
        disposables.push(backGeo, backMat);
      });
    };

    if (modelSrc) {
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        modelSrc,
        (gltf) => {
          if (disposed) return;
          const root = gltf.scene;

          // Center and normalize scale
          const box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = 2.35 / maxDim;
          root.scale.setScalar(scale);
          root.position.sub(center.multiplyScalar(scale));

          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              const mesh = obj as THREE.Mesh;
              disposables.push(mesh.geometry);
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              mats.forEach((m) => {
                if (!m) return;
                // Crisp pixelated textures on the 3D model
                const std = m as THREE.MeshStandardMaterial;
                if (std.map) {
                  std.map.minFilter = THREE.NearestFilter;
                  std.map.magFilter = THREE.NearestFilter;
                  std.map.needsUpdate = true;
                }
                disposables.push(m);
              });
            }
          });

          pivot.add(root);
        },
        undefined,
        () => {
          if (!disposed && fallbackImageSrc) {
            buildFallbackPortrait(fallbackImageSrc);
          }
        }
      );
    } else if (fallbackImageSrc) {
      buildFallbackPortrait(fallbackImageSrc);
    }

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(120, rect.width);
      const cssH = Math.max(120, rect.height);
      const lowW = Math.max(48, Math.floor(cssW / pixelSize));
      const lowH = Math.max(48, Math.floor(cssH / pixelSize));

      renderer.setSize(lowW, lowH, false);
      camera.aspect = cssW / cssH;
      camera.updateProjectionMatrix();
    };

    syncSize();
    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Subtle pointer tilt
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let lastTime = performance.now();
    const animateLoop = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animateLoop);
      if (!inView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reducedMotion) {
        pivot.rotation.y += dt * spinSpeed;
        pivot.position.y = Math.sin(now * 0.0018) * 0.04;
      }
      pivot.rotation.x += (pointerY * 0.1 - pivot.rotation.x) * 0.08;
      pivot.rotation.z += (-pointerX * 0.04 - pivot.rotation.z) * 0.08;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animateLoop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [modelSrc, fallbackImageSrc, pixelSize, spinSpeed, reducedMotion]);

  return (
    <div ref={containerRef} className={`relative h-full w-full ${className}`}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          imageRendering: "pixelated",
          filter: "sepia(0.18) contrast(1.06)",
        }}
      />
    </div>
  );
}

export default PixelModel3D;
