/**
 * Scroll - 스크롤 관련 함수
 * Author: CEO Staff 정성언
 */

/**
 * Smooth Scroll - 부드러운 스크롤 동작
 */
export function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Scroll Animation - 스크롤 시 요소 애니메이션
 */
export function initScrollAnimation() {
  const takeawaySection = document.querySelector('.takeaway-section');
  
  if (!takeawaySection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });

  observer.observe(takeawaySection);
}
