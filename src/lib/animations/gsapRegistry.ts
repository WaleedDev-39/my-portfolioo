'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

let isRegistered = false;

export function registerGsapPlugins() {
  if (typeof window === 'undefined' || isRegistered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  isRegistered = true;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
