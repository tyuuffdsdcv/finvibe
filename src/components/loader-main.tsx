'use client'
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ParticleTextEffect } from './new-hero';

const LOADER_WORDS = ["YOUR TRADES MATTER"];

const Loader = () => {
  const pathname = usePathname();
  const [gone, setGone] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (pathname === '/home2') {
      setGone(true);
      return;
    }
    const MIN_DISPLAY_MS = 2_200;
    const startTime = Date.now();

    const startExit = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      setTimeout(() => {
        setExiting(true);
        window.dispatchEvent(new CustomEvent('loader:exit'));
        setTimeout(() => setGone(true), 800);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      startExit();
      return;
    }
    window.addEventListener('load', startExit);
    return () => window.removeEventListener('load', startExit);
  }, []);

  if (pathname === '/home2') return null;
  if (gone) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        opacity: exiting ? 0 : 1,
        filter: exiting ? 'blur(20px)' : 'blur(0px)',
        transition: 'opacity 0.8s ease, filter 0.8s ease',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      <ParticleTextEffect words={LOADER_WORDS} />
    </div>
  );
};

export default Loader;
