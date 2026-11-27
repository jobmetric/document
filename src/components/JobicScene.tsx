import {useEffect, useRef} from 'react';
import type {WebGLRenderer} from 'three';

export default function JobicScene() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    let generation = 0;

    async function start() {
      const current = ++generation;
      stop?.();
      if (motion.matches) return;

      const T = await import('three').catch(() => null);
      if (!T || current !== generation) return;

      let renderer: WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({alpha: true, antialias: true, powerPreference: 'low-power'});
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(34, 1, .1, 100);
      camera.position.set(6, 5.7, 8.8);
      camera.lookAt(0, 0, 0);

      const stack = new T.Group();
      scene.add(stack);
      const plate = new T.BoxGeometry(3.45, .15, 2.65);
      const edge = new T.EdgesGeometry(plate);
      const core = new T.IcosahedronGeometry(.52, 0);
      const coreEdges = new T.EdgesGeometry(core);
      const tiles = new T.BoxGeometry(.41, .09, .41);
      const ringShape = new T.TorusGeometry(2.64, .012, 6, 96);
      const mint = new T.MeshBasicMaterial({color: 0x8cf4c6});
      const green = new T.MeshBasicMaterial({color: 0x276654});
      const copper = new T.MeshBasicMaterial({color: 0xea9c79});
      const glass = new T.MeshBasicMaterial({color: 0x286b55, transparent: true, opacity: .25, depthWrite: false});
      const outline = new T.LineBasicMaterial({color: 0x97efc9, transparent: true, opacity: .75});
      const foundation = new T.LineBasicMaterial({color: 0xf6a783});
      const ringMaterial = new T.MeshBasicMaterial({color: 0x66d8ad, transparent: true, opacity: .45});
      const layers = [0, 1, 2].map((index) => {
        const layer = new T.Group();
        layer.add(new T.Mesh(plate, glass), new T.LineSegments(edge, index === 0 ? foundation : outline));
        stack.add(layer);
        return layer;
      });

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const tile = new T.Mesh(tiles, (row + col) % 3 === 0 ? mint : green);
          tile.position.set((col - 2) * .54, .13, (row - 1) * .55);
          layers[1].add(tile);
        }
      }
      const crystal = new T.LineSegments(coreEdges, outline);
      crystal.position.y = .6;
      layers[2].add(crystal);
      const orbit = new T.Group();
      const ring = new T.Mesh(ringShape, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      orbit.add(ring);
      for (const [x, z, material] of [[2.64, 0, mint], [0, -2.64, copper]] as const) {
        const node = new T.Mesh(tiles, material);
        node.scale.setScalar(.45);
        node.position.set(x, 0, z);
        orbit.add(node);
      }
      orbit.position.y = -1.55;
      stack.add(orbit);

      let frame = 0;
      let aim = 0;
      let visible = false;
      const draw = (time: number) => {
        const t = time / 1000;
        stack.rotation.y += (Math.sin(t * .4) * .22 + aim - stack.rotation.y) * .055;
        crystal.rotation.y = t * .65;
        crystal.rotation.z = Math.sin(t * .8) * .2;
        orbit.rotation.y = t * .3;
        layers.forEach((layer, index) => {
          layer.position.y = (index - 1) * 1.22 + Math.sin(t * 1.15 + index) * .12;
        });
        renderer.render(scene, camera);
        frame = requestAnimationFrame(draw);
      };
      const resize = new ResizeObserver(() => {
        const {clientWidth: width, clientHeight: height} = host;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      });
      const intersection = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        if (visible) frame = requestAnimationFrame(draw);
        else cancelAnimationFrame(frame);
      });
      const pointer = (event: PointerEvent) => {
        const bounds = host.getBoundingClientRect();
        aim = ((event.clientX - bounds.left) / bounds.width - .5) * .55;
      };
      const reset = () => { aim = 0; };
      const contextLost = (event: Event) => {
        event.preventDefault();
        stop?.();
      };
      host.appendChild(renderer.domElement);
      resize.observe(host);
      intersection.observe(host);
      host.addEventListener('pointermove', pointer);
      host.addEventListener('pointerleave', reset);
      renderer.domElement.addEventListener('webglcontextlost', contextLost);
      stop = () => {
        stop = undefined;
        cancelAnimationFrame(frame);
        resize.disconnect();
        intersection.disconnect();
        host.removeEventListener('pointermove', pointer);
        host.removeEventListener('pointerleave', reset);
        renderer.domElement.removeEventListener('webglcontextlost', contextLost);
        renderer.domElement.remove();
        [plate, edge, core, coreEdges, tiles, ringShape, mint, green, copper, glass, outline, foundation, ringMaterial]
          .forEach((asset) => asset.dispose());
        renderer.dispose();
      };
    }

    void start();
    motion.addEventListener('change', start);
    return () => {
      generation++;
      stop?.();
      motion.removeEventListener('change', start);
    };
  }, []);

  return <div ref={container} aria-hidden="true" data-jobic-scene />;
}
