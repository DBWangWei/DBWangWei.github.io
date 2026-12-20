/**
 * A small Three.js research-network layer for the homepage hero.
 *
 * It is deliberately loaded only on the homepage, stays behind the portrait,
 * and disappears for reduced-motion users or browsers without WebGL.
 */
(() => {
  const isHomepage = () => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return path === '/' || path === '/index.html';
  };

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const disposeCanvas = () => {
    document.querySelectorAll('.home-three-layer').forEach((layer) => {
      const renderer = layer.__renderer;
      if (renderer) renderer.dispose();
      layer.remove();
    });
  };

  const initHomepageNetwork = () => {
    if (!isHomepage() || window.innerWidth <= 760 || prefersReducedMotion() || typeof window.THREE === 'undefined') {
      disposeCanvas();
      return;
    }

    const mount = document.querySelector('.home-hero__visual--photo');
    if (!mount || mount.querySelector('.home-three-layer')) return;

    const layer = document.createElement('div');
    layer.className = 'home-three-layer';
    layer.setAttribute('aria-hidden', 'true');
    mount.appendChild(layer);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    layer.appendChild(renderer.domElement);
    layer.__renderer = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.z = 6.6;

    const points = [
      [-2.2, 1.4, 0.1], [-1.2, 0.85, -0.2], [-0.1, 1.55, 0.25], [1.15, 1.1, -0.15],
      [2.1, 0.5, 0.2], [-1.8, -0.1, -0.1], [-0.65, -0.55, 0.2], [0.55, -0.15, -0.2],
      [1.7, -0.85, 0.1], [-1.1, -1.55, -0.25], [0.15, -1.35, 0.15], [1.25, -1.65, -0.15],
    ];
    const links = [
      [0, 1], [0, 2], [1, 2], [1, 5], [1, 6], [2, 3], [2, 7], [3, 4], [3, 7],
      [4, 8], [5, 6], [5, 9], [6, 7], [6, 9], [6, 10], [7, 8], [7, 10], [8, 11],
      [9, 10], [10, 11],
    ];

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    const pointMaterial = new THREE.PointsMaterial({
      color: 0xdce8ff,
      size: 0.075,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const pointCloud = new THREE.Points(pointGeometry, pointMaterial);
    scene.add(pointCloud);

    const linePositions = links.flatMap(([from, to]) => [...points[from], ...points[to]]);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xa9c7ff,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let animationId = null;
    let time = 0;
    const animate = () => {
      animationId = window.requestAnimationFrame(animate);
      time += 0.0035;
      pointCloud.rotation.y = Math.sin(time * 0.65) * 0.16;
      pointCloud.rotation.z = time * 0.12;
      lines.rotation.copy(pointCloud.rotation);
      pointCloud.position.y = Math.sin(time * 0.9) * 0.035;
      lines.position.y = pointCloud.position.y;
      renderer.render(scene, camera);
    };
    const stop = () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      animationId = null;
    };
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (!animationId) animate();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    layer.__cleanup = () => {
      stop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      pointGeometry.dispose();
      pointMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
    animate();
  };

  const boot = () => {
    if (!isHomepage()) {
      disposeCanvas();
      return;
    }
    if (typeof window.THREE !== 'undefined') {
      initHomepageNetwork();
      return;
    }
    const script = document.createElement('script');
    script.src = new URL('javascripts/three.min.js', document.baseURI).href;
    script.async = true;
    script.onload = initHomepageNetwork;
    script.onerror = () => disposeCanvas();
    document.head.appendChild(script);
  };

  const disposeWithCleanup = () => {
    document.querySelectorAll('.home-three-layer').forEach((layer) => {
      if (layer.__cleanup) layer.__cleanup();
      else if (layer.__renderer) layer.__renderer.dispose();
      layer.remove();
    });
  };

  if (window.document$ && typeof window.document$.subscribe === 'function') {
    window.document$.subscribe(() => {
      disposeWithCleanup();
      boot();
    });
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
