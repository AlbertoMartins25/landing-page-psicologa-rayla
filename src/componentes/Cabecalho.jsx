import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { configuracaoSite } from '../config/configuracaoSite';
import { BotaoAgendamento } from './BotaoAgendamento';
import logoClaro from '../ativos/imagens/logo-claro.png';
import logoEscuro from '../ativos/imagens/logo-escuro.png';

export function Cabecalho({ aoClicarNaoConfigurado }) {
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  useEffect(() => {
    const aoPressionarTecla = (evento) => {
      if (evento.key === 'Escape') setMenuAberto(false);
    };
    window.addEventListener('keydown', aoPressionarTecla);
    return () => window.removeEventListener('keydown', aoPressionarTecla);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuAberto]);

  return (
    <>
      <header className={`cabecalho ${rolou ? 'cabecalho--rolado' : ''}`}>
        <div className="recipiente cabecalho__interno">
          <a
            href="#inicio"
            className="cabecalho__marca"
            aria-label="Rayla Barros — Psicóloga CRP 22/08476, voltar ao início"
          >
            <img
              src={rolou ? logoEscuro : logoClaro}
              alt="Logotipo Rayla Barros — Psicóloga CRP 22/08476"
              className="cabecalho__logo"
              width="180"
              height="94"
            />
          </a>

          <nav className="cabecalho__navegacao" aria-label="Navegação principal">
            <ul className="cabecalho__links">
              {configuracaoSite.navegacao.map((item) => (
                <li key={item.destino}>
                  <a href={item.destino} className="cabecalho__link">
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <BotaoAgendamento
              texto="Agendar atendimento"
              variante={rolou ? 'primario' : 'claro'}
              compacto
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
          </nav>

          <button
            type="button"
            className="cabecalho__botao-menu"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="navegacao-movel"
            onClick={() => setMenuAberto((anterior) => !anterior)}
          >
            {menuAberto ? <X size={24} strokeWidth={1.7} /> : <Menu size={24} strokeWidth={1.7} />}
          </button>
        </div>
      </header>

      {/* Menu Móvel fora do <header> para não sofrer recorte do backdrop-filter ao rolar */}
      <div
        id="navegacao-movel"
        className={`menu-movel ${menuAberto ? 'menu-movel--aberto' : ''}`}
        aria-hidden={!menuAberto}
        onClick={() => setMenuAberto(false)}
      >
        <div
          className="menu-movel__painel"
          onClick={(evento) => evento.stopPropagation()}
        >
          <div className="menu-movel__topo">
            <img
              src={logoClaro}
              alt="Rayla Barros — Psicóloga CRP 22/08476"
              className="menu-movel__logo"
              width="160"
              height="84"
            />
            <button
              type="button"
              className="menu-movel__fechar"
              aria-label="Fechar menu"
              onClick={() => setMenuAberto(false)}
            >
              <X size={26} strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Navegação móvel">
            <ul className="menu-movel__links">
              {configuracaoSite.navegacao.map((item) => (
                <li key={item.destino}>
                  <a
                    href={item.destino}
                    className="menu-movel__link"
                    onClick={() => setMenuAberto(false)}
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-movel__rodape">
            <BotaoAgendamento
              texto={configuracaoSite.inicio.textoBotao}
              variante="claro"
              classeExtra="menu-movel__cta"
              aoClicarNaoConfigurado={(mensagem) => {
                setMenuAberto(false);
                aoClicarNaoConfigurado?.(mensagem);
              }}
            />
            <p className="menu-movel__crp">
              {configuracaoSite.profissional.nome} • {configuracaoSite.profissional.crp}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
