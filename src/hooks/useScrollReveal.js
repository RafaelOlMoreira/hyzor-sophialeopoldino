import { useEffect } from 'react';

/**
 * Revela elementos marcados com [data-reveal] conforme entram na viewport.
 *
 * - Usa um único IntersectionObserver compartilhado (barato).
 * - Adiciona a classe `is-visible` uma vez e para de observar o elemento.
 * - Respeita prefers-reduced-motion: nesse caso mostra tudo imediatamente.
 * - Sem suporte a IntersectionObserver, também mostra tudo (fail-safe).
 *
 * Para escalonar (stagger), defina a variável CSS no elemento:
 *   style={{ '--reveal-delay': '120ms' }}
 */
export default function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
