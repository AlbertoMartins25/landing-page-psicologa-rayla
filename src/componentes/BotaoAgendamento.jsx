import { ArrowUpRight } from 'lucide-react';
import { obterLinkWhatsApp } from '../config/configuracaoSite';

export function BotaoAgendamento({
  texto = 'Agendar minha consulta',
  variante = 'primario',
  compacto = false,
  mensagemPersonalizada,
  aoClicarNaoConfigurado,
  classeExtra = '',
}) {
  const linkWhatsApp = obterLinkWhatsApp(mensagemPersonalizada);
  const classes = [
    'botao-cta',
    `botao-cta--${variante}`,
    compacto ? 'botao-cta--compacto' : '',
    classeExtra,
  ]
    .filter(Boolean)
    .join(' ');

  if (linkWhatsApp) {
    return (
      <a
        href={linkWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{texto}</span>
        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() => aoClicarNaoConfigurado?.(mensagemPersonalizada)}
    >
      <span>{texto}</span>
      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
