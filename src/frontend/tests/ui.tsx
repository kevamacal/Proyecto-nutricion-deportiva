import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { Screen } from './fixtures';
import '../src/index.css';

if (import.meta.env.DEV) {
  createRoot(document.getElementById('root')!).render(
    <MotionConfig reducedMotion="user"><Screen screen={new URLSearchParams(location.search).get('screen') || 'auth'} /></MotionConfig>
  );
}
