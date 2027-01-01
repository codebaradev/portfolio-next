"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const MASK_URL = "/earth-land-mask.jpg";

const EARTH_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAGMENT = /* glsl */ `
  uniform sampler2D uMask;
  uniform vec3 uOcean;
  uniform vec3 uLand;
  uniform vec3 uRim;
  uniform vec3 uLight;

  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float mask = texture2D(uMask, vUv).r;
    float land = smoothstep(0.32, 0.62, mask);

    vec3 n = normalize(vNormal);
    float wrap = clamp(dot(n, normalize(uLight)) * 0.5 + 0.5, 0.0, 1.0);
    float shade = mix(0.32, 1.12, pow(wrap, 1.5));

    vec3 base = mix(uOcean, uLand, land);
    vec3 col = base * shade;

    float fresnel = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.4);
    col = mix(col, uRim, fresnel * 0.9);
    col += uRim * pow(fresnel, 3.0) * 0.28;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uRim;

  varying vec3 vNormal;

  void main() {
    vec3 n = normalize(vNormal);
    float rim = pow(1.0 - abs(n.z), 3.0);
    gl_FragColor = vec4(uRim, rim * 0.5);
    #include <colorspace_fragment>
  }
`;

type Rgb = [number, number, number];

function readTokenColor(
  root: HTMLElement,
  probe: HTMLElement,
  ctx: CanvasRenderingContext2D | null,
  tokens: string[],
  fallback: Rgb
): Rgb {
  const rootStyle = getComputedStyle(root);

  for (const token of tokens) {
    if (!rootStyle.getPropertyValue(token).trim()) continue;

    probe.style.color = "";
    probe.style.color = `var(${token})`;
    const resolved = getComputedStyle(probe).color;
    if (!resolved) continue;

    if (ctx) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "#000000";
      ctx.fillStyle = resolved;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      return [data[0], data[1], data[2]];
    }

    const match = resolved.match(/\d+(?:\.\d+)?/g);
    if (match && match.length >= 3) {
      return [Number(match[0]), Number(match[1]), Number(match[2])];
    }
  }

  return fallback;
}

export default function EarthHorizon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const host = container;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      // No WebGL: the static gradient overlay alone still looks fine.
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 0.5, -0.5, 0.1, 10);
    camera.position.z = 3;

    const blankMask = new THREE.DataTexture(
      new Uint8Array([0, 0, 0, 255]),
      1,
      1,
      THREE.RGBAFormat
    );
    blankMask.needsUpdate = true;

    const uniforms = {
      uMask: { value: blankMask as THREE.Texture },
      uOcean: { value: new THREE.Color() },
      uLand: { value: new THREE.Color() },
      uRim: { value: new THREE.Color() },
      uLight: { value: new THREE.Vector3(-0.55, 0.7, 0.55).normalize() },
    };

    const geometry = new THREE.SphereGeometry(1, 96, 64);
    const earthMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: EARTH_VERTEX,
      fragmentShader: EARTH_FRAGMENT,
    });
    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: { uRim: uniforms.uRim },
      vertexShader: EARTH_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = 0.85;
    const earth = new THREE.Mesh(geometry, earthMaterial);
    earth.rotation.y = -2.1;
    tiltGroup.add(earth);

    const atmosphere = new THREE.Mesh(geometry, atmosphereMaterial);
    atmosphere.renderOrder = 1;

    scene.add(tiltGroup, atmosphere);

    let disposed = false;
    let maskTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();
    loader.load(
      MASK_URL,
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.NoColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        maskTexture = tex;
        uniforms.uMask.value = tex;
        render();
      },
      undefined,
      () => {
        // Keep the blank mask; the ocean/rim gradient still renders.
      }
    );

    function render() {
      if (disposed) return;
      renderer.render(scene, camera);
    }

    function applyTheme() {
      const root = document.documentElement;
      const probe = document.createElement("span");
      probe.style.cssText =
        "position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;";
      document.body.appendChild(probe);
      const colorCanvas = document.createElement("canvas");
      colorCanvas.width = 1;
      colorCanvas.height = 1;
      const ctx = colorCanvas.getContext("2d", { willReadFrequently: true });

      const ocean = readTokenColor(
        root,
        probe,
        ctx,
        ["--earth-ocean", "--secondary", "--background"],
        [217, 198, 171]
      );
      const land = readTokenColor(
        root,
        probe,
        ctx,
        ["--earth-land", "--primary", "--foreground"],
        [154, 107, 63]
      );
      const rim = readTokenColor(
        root,
        probe,
        ctx,
        ["--earth-rim", "--ring", "--primary", "--accent"],
        [192, 139, 87]
      );

      probe.remove();

      uniforms.uOcean.value.setRGB(
        ocean[0] / 255,
        ocean[1] / 255,
        ocean[2] / 255,
        THREE.SRGBColorSpace
      );
      uniforms.uLand.value.setRGB(
        land[0] / 255,
        land[1] / 255,
        land[2] / 255,
        THREE.SRGBColorSpace
      );
      uniforms.uRim.value.setRGB(
        rim[0] / 255,
        rim[1] / 255,
        rim[2] / 255,
        THREE.SRGBColorSpace
      );
      render();
    }
    applyTheme();

    function resize() {
      const rect = host.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);

      const aspect = width / height;
      camera.left = -aspect / 2;
      camera.right = aspect / 2;
      camera.top = 0.5;
      camera.bottom = -0.5;
      camera.updateProjectionMatrix();

      // Show only the upper cap (~1/3 of the section height) as a horizon.
      const capFraction = 0.36;
      const neededRadius =
        (Math.pow(aspect * 0.55, 2) + capFraction * capFraction) /
        (2 * capFraction);
      const radius = Math.max(1.6, aspect * 0.85, neededRadius);
      const centerY = -0.5 + capFraction - radius;

      tiltGroup.position.set(0, centerY, 0);
      tiltGroup.scale.setScalar(radius);
      atmosphere.position.set(0, centerY, 0);
      atmosphere.scale.setScalar(radius * 1.04);

      render();
    }
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });

    let visible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncLoop();
      },
      { rootMargin: "80px" }
    );
    intersectionObserver.observe(container);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      syncLoop();
    };
    motionQuery.addEventListener("change", onMotionChange);

    let raf = 0;
    let lastTime = performance.now();

    function syncLoop() {
      const shouldRun = visible && !reducedMotion && !disposed;
      if (shouldRun && !raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!shouldRun && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function tick(now: number) {
      raf = 0;
      if (disposed || !visible || reducedMotion) return;
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      earth.rotation.y += delta * 0.075;
      render();
      raf = requestAnimationFrame(tick);
    }

    syncLoop();

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      geometry.dispose();
      earthMaterial.dispose();
      atmosphereMaterial.dispose();
      blankMask.dispose();
      maskTexture?.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/30 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background/50 to-transparent" />
    </div>
  );
}
