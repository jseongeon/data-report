/**
 * Animations - 애니메이션 관련 함수
 * Author: CEO Staff 정성언
 */

/**
 * Scroll Animation - 요소가 뷰포트에 들어올 때 애니메이션 적용 (토스 스타일)
 */
export function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 애니메이션 대상 요소들
  const animatedElements = document.querySelectorAll(
    '.problem-item, .process-card, .structure-item, .value-card, .result-card, .tool-tag'
  );

  animatedElements.forEach((el, index) => {
    el.classList.add('animate-on-scroll');
    // Stagger 효과를 위한 지연 시간 추가
    if (el.classList.contains('tool-tag') || el.classList.contains('process-card')) {
      el.style.transitionDelay = `${index * 0.05}s`;
    }
    observer.observe(el);
  });

  // 섹션 헤더 애니메이션
  const sectionHeaders = document.querySelectorAll('.eyebrow, .title-lg, .title-md, .process-header');
  sectionHeaders.forEach(header => {
    header.classList.add('animate-fade');
    observer.observe(header);
  });
}

/**
 * Counter Animation - 숫자 카운팅 애니메이션
 */
export function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    observer.observe(counter);
  });
}

/**
 * 개별 카운터 애니메이션 실행
 * @param {HTMLElement} element - 카운터 요소
 */
function animateCounter(element) {
  const text = element.textContent;
  const hasPercent = text.includes('%');
  const hasPlus = text.includes('+');

  // 숫자 추출
  const numericValue = parseFloat(text.replace(/[^0-9.]/g, ''));
  const decimalPlaces = (text.split('.')[1] || '').replace(/[^0-9]/g, '').length;

  const duration = 2000; // 2초
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // easeOutQuart 이징 함수
    const easeProgress = 1 - Math.pow(1 - progress, 4);
    const currentValue = numericValue * easeProgress;

    let displayValue = currentValue.toFixed(decimalPlaces);

    if (hasPlus) displayValue = '+' + displayValue;
    if (hasPercent) displayValue += '%';

    element.textContent = displayValue;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}
