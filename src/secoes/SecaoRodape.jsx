import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { configuracaoSite, obterLinkWhatsApp } from '../config/configuracaoSite';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';
import logoClaro from '../ativos/imagens/logo-claro.png';

export function SecaoRodape({ aoClicarNaoConfigurado }) {
  const anoAtual = new Date().getFullYear();
  const linkWhatsApp = obterLinkWhatsApp();
  const { profissional, redesSociais, navegacao, rodape } = configuracaoSite;

  return (
    <footer className="rodape">
      <div className="recipiente">
        <div className="rodape__grade">
          <div className="rodape__coluna-marca">
            <a href="#inicio" aria-label="Voltar ao início">
              <img
                src={logoClaro}
                alt="Logotipo oficial Rayla Barros — Psicóloga CRP 22/08476"
                className="rodape__logo"
                width="200"
                height="105"
                loading="lazy"
              />
            </a>
            <p className="rodape__assinatura">
              {profissional.nome} • {profissional.cargo} • {profissional.crp}
            </p>
            <BotaoAgendamento
              texto={configuracaoSite.inicio.textoBotao}
              variante="contorno-claro"
              compacto
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
              classeExtra="rodape__cta"
            />
          </div>

          <div className="rodape__coluna">
            <h3 className="rodape__titulo-coluna">Navegação</h3>
            <ul className="rodape__lista">
              {navegacao.map((item) => (
                <li key={item.destino}>
                  <a href={item.destino} className="rodape__link">
                    {item.rotulo}
                  </a>
                </li>
              ))}
              <li>
                <a href="#como-funciona" className="rodape__link">
                  Como funciona
                </a>
              </li>
            </ul>
          </div>

          <div className="rodape__coluna">
            <h3 className="rodape__titulo-coluna">Atendimento e Contato</h3>
            <p className="rodape__info">{rodape.infoAtendimento}</p>
            <div className="rodape__canais">
              {linkWhatsApp ? (
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rodape__canal"
                >
                  <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="rodape__canal"
                  onClick={() => aoClicarNaoConfigurado?.()}
                >
                  <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>WhatsApp (agendamento)</span>
                </button>
              )}

              {redesSociais.instagramUrl && (
                <a
                  href={redesSociais.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rodape__canal"
                >
                  <Instagram size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>{redesSociais.instagramUsuario || 'Instagram'}</span>
                </a>
              )}

              {redesSociais.email && (
                <a
                  href={`mailto:${redesSociais.email}`}
                  className="rodape__canal"
                >
                  <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>{redesSociais.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="rodape__base">
          <p className="rodape__etica">{rodape.notaEtica}</p>
          <p className="rodape__direitos">
            © {anoAtual} {profissional.nome} — {profissional.cargo} {profissional.crp}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
