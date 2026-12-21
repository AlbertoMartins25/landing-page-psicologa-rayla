import { useEffect } from 'react';
import { configuracaoSite } from '../config/configuracaoSite';

export function ModalAvisoWhatsApp({ aberto, mensagem, aoFechar }) {
  useEffect(() => {
    if (!aberto) return;
    const aoPressionarTecla = (evento) => {
      if (evento.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', aoPressionarTecla);
    return () => window.removeEventListener('keydown', aoPressionarTecla);
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  return (
    <div
      className="aviso-wa-fundo"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-aviso-whatsapp"
      onClick={aoFechar}
    >
      <div className="aviso-wa-cartao" onClick={(evento) => evento.stopPropagation()}>
        <h3 id="titulo-aviso-whatsapp">Canal de agendamento via WhatsApp</h3>
        <p>
          A integração com o WhatsApp está pronta e configurada com a mensagem
          abaixo. Assim que o número oficial da psicóloga Rayla Barros for
          inserido em <code>src/config/configuracaoSite.js</code>, este botão abrirá a
          conversa diretamente.
        </p>
        <div className="aviso-wa-previa">
          “{mensagem || configuracaoSite.whatsapp.mensagemPadrao}”
        </div>
        <div className="aviso-wa-acoes">
          <button
            type="button"
            className="botao-cta botao-cta--primario botao-cta--compacto"
            onClick={aoFechar}
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
