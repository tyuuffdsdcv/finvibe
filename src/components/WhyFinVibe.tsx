"use client";

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    id: 'register',
    num: '1',
    title: 'Register',
    body: 'Open an account and fill in your credentials to access our trading platform.',
  },
  {
    id: 'fund',
    num: '2',
    title: 'Fund',
    body: 'Transfer your funds using multiple payment options for smooth onboarding experience.',
  },
  {
    id: 'trade',
    num: '3',
    title: 'Trade',
    body: 'Trade confidently anytime and work toward achieving your financial freedom.',
  },
];

// --- Three.js gravitational mesh background ---
const MeshCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();

    const geometry = new THREE.PlaneGeometry(40, 40, 50, 50);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColor: { value: new THREE.Color(0x9dff00) },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying float vIntensity;

        void main() {
          vec3 pos = position;
          float mouseDist = distance(pos.xy, uMouse * 20.0);
          float warp = 1.0 - smoothstep(0.0, 5.0, mouseDist);
          pos.z += warp * 3.0;
          vIntensity = warp;
          pos.z += sin(pos.x * 0.5 + uTime * 0.5) * 0.1;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vIntensity;
        void main() {
          gl_FragColor = vec4(uColor * vIntensity, vIntensity * 0.8);
        }
      `,
      wireframe: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      material.uniforms.uTime.value = clock.getElapsedTime();
      material.uniforms.uMouse.value.lerp(mouse, 0.05);
      mesh.rotation.x = -0.2;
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
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};

// --- Main Section ---
export default function WhyFinVibe() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading words - play on enter, reverse on leave (matches About.tsx)
      gsap.from('.why-heading-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.why-section-header',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });

      // Subtitle - scrub in/out (matches About.tsx about-body pattern)
      gsap.utils.toArray<HTMLElement>('.why-body').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        );
      });

      // Step cards - scrub in/out (matches About.tsx about-pillar pattern)
      gsap.utils.toArray<HTMLElement>('.why-step').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 55%',
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why" className="relative bg-navy overflow-hidden py-24 md:py-36">
      {/* Three.js gravitational mesh */}
      <MeshCanvas />

      {/* Dark overlay so text stays legible over the mesh */}
      <div className="absolute inset-0 z-[1] bg-navy/60" />

      {/* ── Header ── */}
      <div className="why-section-header relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-6 text-center">
        <p className="why-body font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">
          Get Started
        </p>

        <div className="overflow-hidden mb-3">
          <div className="clip-line overflow-hidden inline-block">
            <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-white">
              Sign Up in Minutes,
            </span>
          </div>
        </div>

        <div className="overflow-hidden mb-8">
          <div className="clip-line overflow-hidden inline-block">
            <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-lime">
              Start Trading Now!
            </span>
          </div>
        </div>

        <p className="why-body font-body text-white/40 text-base leading-relaxed max-w-xl mx-auto">
          Follow these quick steps to set up your account and start trading with a Global broker.
        </p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.06]"
        />
      </div>

      {/* ── Steps ── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
        {STEPS.map((step) => (
          <div
            key={step.id}
            className="why-step group flex flex-col items-center text-center px-8 py-12 hover:bg-white/[0.03] transition-colors duration-500"
          >
            <span className="font-heading text-[clamp(3.5rem,7vw,6rem)] leading-none text-lime/20 group-hover:text-lime/50 transition-colors duration-500 mb-4 select-none">
              {step.num}
            </span>
            <h3 className="font-heading text-[clamp(1.6rem,2.5vw,2.2rem)] uppercase tracking-tight text-white mb-4 group-hover:text-lime/90 transition-colors duration-500">
              {step.title}
            </h3>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
              {step.body}
            </p>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="why-body relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 flex justify-center">
        <motion.a
          href="https://my.finvibescapital.com/login"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-3 bg-lime text-navy font-heading text-[13px] uppercase tracking-widest px-8 py-4 hover:bg-lime/90 transition-colors duration-300"
        >
          Open Account →
        </motion.a>
      </div>
    </section>
  );
}
