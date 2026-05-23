'use client'
import React, { useEffect, useState } from 'react';
import { ParticleTextEffect } from './new-hero';

const LOADER_WORDS = ["YOUR TRADES MATTER"];

const Loader = () => {
  const [gone, setGone] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const MIN_DISPLAY_MS = 5_000;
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
