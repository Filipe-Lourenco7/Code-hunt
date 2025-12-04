import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import modelUrl from "../assets/codehunt3d.glb";

const Logo3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    camera.position.z = 6;

    // Luzes
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00ff88, 0.9);
    rimLight.position.set(-4, -3, -5);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    let logo3D = null;
    let frameId;

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      gltf => {
        logo3D = gltf.scene;
        logo3D.scale.set(0.3, 0.3, 0.3);
        logo3D.scale.x *= -1;
        logo3D.rotation.x = 0.18;

        logo3D.traverse(child => {
          if (child.isMesh) {
            child.material = new THREE.MeshStandardMaterial({
              color: 0x0f172a,
              metalness: 0.25,
              roughness: 0.75,
              emissive: new THREE.Color(0x00ff88),
              emissiveIntensity: 0.12
            });
          }
        });

        scene.add(logo3D);
      },
      undefined,
      error => {
        console.error("Erro carregando modelo 3D:", error);
      }
    );

    const resize = () => {
      const parent = canvas.parentElement;
      const size = parent ? Math.min(parent.clientWidth, 340) : 300;
      renderer.setSize(size, size);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (logo3D) {
        logo3D.rotation.y += 0.01;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto pointer-events-none"
    />
  );
};

export default Logo3D;
