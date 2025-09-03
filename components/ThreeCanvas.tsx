
import React, { useRef, useEffect } from 'react';

// Since THREE and gsap are loaded from a CDN, we declare them to TypeScript
declare const THREE: any;
declare const gsap: any;

interface ThreeCanvasProps {
  isCelebrating: boolean;
}

const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ isCelebrating }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<any>(null); // To hold scene objects for cleanup

  useEffect(() => {
    if (!canvasRef.current || sceneRef.current) return; // Prevent re-initialization

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    camera.position.z = 50;

    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1);
    pointLight1.position.set(50, 50, 50);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff6a88, 0.8);
    pointLight2.position.set(-50, -50, -50);
    scene.add(pointLight2);

    const heartShape = new THREE.Shape();
    const x = 0, y = 0;
    heartShape.moveTo(x + 25, y + 25);
    heartShape.bezierCurveTo(x + 25, y + 25, x + 20, y, x, y);
    heartShape.bezierCurveTo(x - 30, y, x - 30, y + 35, x - 30, y + 35);
    heartShape.bezierCurveTo(x - 30, y + 55, x - 10, y + 77, x + 25, y + 95);
    heartShape.bezierCurveTo(x + 60, y + 77, x + 80, y + 55, x + 80, y + 35);
    heartShape.bezierCurveTo(x + 80, y + 35, x + 80, y, x + 50, y);
    heartShape.bezierCurveTo(x + 35, y, x + 25, y + 25, x + 25, y + 25);

    const extrudeSettings = { depth: 8, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 1, bevelThickness: 1 };
    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    heartGeometry.scale(0.08, 0.08, 0.08);

    const heartMaterials = [
      new THREE.MeshPhongMaterial({ color: 0xff6a88, shininess: 80, specular: 0xffffff }),
      new THREE.MeshPhongMaterial({ color: 0xff99ac, shininess: 60, specular: 0xffffff }),
      new THREE.MeshPhongMaterial({ color: 0xee5577, shininess: 100, specular: 0xffffff })
    ];

    const heartMeshGroup = new THREE.Group();
    scene.add(heartMeshGroup);

    for (let i = 0; i < 25; i++) {
      const material = heartMaterials[Math.floor(Math.random() * heartMaterials.length)];
      const heart = new THREE.Mesh(heartGeometry, material);
      heart.position.set((Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100);
      heart.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const scale = Math.random() * 0.8 + 0.4;
      heart.scale.set(scale, scale, scale);
      heart.userData = {
        initialPosition: heart.position.clone(),
        amplitude: Math.random() * 2 + 1,
        speed: Math.random() * 0.01 + 0.005,
      };
      heartMeshGroup.add(heart);
    }

    sceneRef.current = { renderer, scene, camera, heartMeshGroup };

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      heartMeshGroup.children.forEach(heart => {
        heart.position.y = heart.userData.initialPosition.y + Math.sin(Date.now() * heart.userData.speed + heart.userData.initialPosition.x) * heart.userData.amplitude;
        heart.position.x = heart.userData.initialPosition.x + Math.cos(Date.now() * heart.userData.speed + heart.userData.initialPosition.y) * heart.userData.amplitude;
        heart.rotation.y += 0.005;
        heart.rotation.z += 0.002;
      });
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isCelebrating && sceneRef.current?.heartMeshGroup) {
        gsap.to(sceneRef.current.heartMeshGroup.children, {
            x: (i: any, target: any) => target.position.x > 0 ? "+=200" : "-=200",
            y: (i: any, target: any) => target.position.y > 0 ? "+=200" : "-=200",
            z: (i: any, target: any) => target.position.z > 0 ? "+=200" : "-=200",
            duration: 4,
            ease: "power2.in",
            stagger: 0.05,
            onUpdate: function() {
                this.targets().forEach((target: any) => {
                    if (target.material) {
                        target.material.opacity = 1 - this.progress();
                        target.material.transparent = true;
                    }
                });
            },
            onComplete: () => {
                if(sceneRef.current.heartMeshGroup) sceneRef.current.heartMeshGroup.clear();
            }
        });
    }
  }, [isCelebrating]);

  return <canvas id="three-canvas" ref={canvasRef} className="fixed top-0 left-0 w-screen h-screen"></canvas>;
};

export default ThreeCanvas;
