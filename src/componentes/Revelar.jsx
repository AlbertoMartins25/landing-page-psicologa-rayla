import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Revelar({
  children,
  atraso = 0,
  deslocamentoY = 18,
  duracao = 0.52,
  className = '',
  como = 'div',
}) {
  const prefereMovimentoReduzido = useReducedMotion();
  const referencia = useRef(null);
  const [revelado, setRevelado] = useState(false);

  useEffect(() => {
    if (prefereMovimentoReduzido) {
      setRevelado(true);
      return;
    }

    const elemento = referencia.current;
    if (!elemento) return;

    const verificarPosicao = () => {
      const retangulo = elemento.getBoundingClientRect();
      // Revela se o elemento está visível OU acima da dobra atual (evita seções invisíveis após salto de âncora)
      if (retangulo.top < window.innerHeight * 1.05) {
        setRevelado(true);
        return true;
      }
      return false;
    };

    if (verificarPosicao()) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting || entrada.boundingClientRect.top < window.innerHeight) {
            setRevelado(true);
            observador.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px -10px 0px',
      }
    );

    observador.observe(elemento);

    const aoRolarOuMudarAncora = () => {
      if (verificarPosicao()) {
        observador.disconnect();
      }
    };

    window.addEventListener('hashchange', aoRolarOuMudarAncora);
    window.addEventListener('scroll', aoRolarOuMudarAncora, { passive: true });

    return () => {
      observador.disconnect();
      window.removeEventListener('hashchange', aoRolarOuMudarAncora);
      window.removeEventListener('scroll', aoRolarOuMudarAncora);
    };
  }, [prefereMovimentoReduzido]);

  if (prefereMovimentoReduzido) {
    const Tag = como;
    return <Tag className={className}>{children}</Tag>;
  }

  const TagAnimada = motion[como] || motion.div;

  return (
    <TagAnimada
      ref={referencia}
      className={className}
      initial={{ opacity: 0, y: deslocamentoY }}
      animate={revelado ? { opacity: 1, y: 0 } : { opacity: 0, y: deslocamentoY }}
      transition={{
        duration: duracao,
        delay: revelado ? atraso : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </TagAnimada>
  );
}
