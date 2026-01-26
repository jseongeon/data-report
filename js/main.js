/**
 * Main - 애플리케이션 진입점
 * Author: CEO Staff 정성언
 */

import { initScrollAnimations, initCounterAnimation } from './animations.js';
import { initSmoothScroll, initScrollAnimation } from './scroll.js';

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  initSmoothScroll();
  initCounterAnimation();
  initScrollAnimation();
});
