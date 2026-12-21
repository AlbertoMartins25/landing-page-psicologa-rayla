import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { obterLinkWhatsApp } from '../config/configuracaoSite';

export function WhatsAppFlutuante({ aoClicarNaoConfigurado }) {
  const [visivel, setVisivel] = useState(false);
  const linkWhatsApp = obterLinkWhatsApp();

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 420);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  const classe = `whatsapp-flutuante ${visivel ? 'whatsapp-flutuante--visivel' : ''}`;

  if (linkWhatsApp) {
    return (
      <a
        href={linkWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={classe}
        aria-label="Agendar consulta pelo WhatsApp"
        title="Falar pelo WhatsApp"
      >
        <MessageCircle size={22} strokeWidth={1.75} aria-hidden="true" />
        <span className="whatsapp-flutuante__rotulo">WhatsApp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classe}
      aria-label="Agendar consulta pelo WhatsApp"
      title="Falar pelo WhatsApp"
      onClick={() => aoClicarNaoConfigurado?.()}
    >
      <MessageCircle size={22} strokeWidth={1.75} aria-hidden="true" />
      <span className="whatsapp-flutuante__rotulo">WhatsApp</span>
    </button>
  );
}
