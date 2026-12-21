import { motion, useReducedMotion } from 'framer-motion';
import { configuracaoSite } from '../config/configuracaoSite';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';
import fotoInicio from '../ativos/imagens/rayla-poltrona-vertical.webp';
import marcaBorboleta from '../ativos/imagens/marca-borboleta-clara.png';

export function SecaoInicio({ aoClicarNaoConfigurado }) {
  const prefereMovimentoReduzido = useReducedMotion();
  const { inicio } = configuracaoSite;

  const animacaoEntrada = (atraso = 0) =>
    prefereMovimentoReduzido
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay: atraso, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="inicio" className="heroi" aria-labelledby="titulo-inicio">
      <div className="heroi__marca-dagua" aria-hidden="true">
        <img src={marcaBorboleta} alt="" width="440" height="440" />
      </div>

      <div className="recipiente heroi__grade">
        <div className="heroi__conteudo">
          <motion.div {...animacaoEntrada(0.05)}>
            <span className="etiqueta etiqueta--escuro">{inicio.etiqueta}</span>
          </motion.div>

          <motion.h1 id="titulo-inicio" className="titulo-destaque heroi__titulo" {...animacaoEntrada(0.14)}>
            {inicio.tituloLinha1}
            <br />
            <span className="heroi__titulo-destaque">{inicio.tituloLinha2}</span>
          </motion.h1>

          <motion.p className="heroi__subtitulo" {...animacaoEntrada(0.24)}>
            {inicio.subtitulo}
          </motion.p>

          <motion.div className="heroi__acoes" {...animacaoEntrada(0.32)}>
            <BotaoAgendamento
              texto={inicio.textoBotao}
              variante="claro"
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
            <a href="#sobre" className="heroi__link-secundario">
              {inicio.textoLinkSecundario}
            </a>
          </motion.div>
        </div>

        <motion.div
          className="heroi__midia"
          {...(prefereMovimentoReduzido
            ? {}
            : {
                initial: { opacity: 0, y: 22 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          <div className="heroi__arco" aria-hidden="true" />
          <figure className="heroi__moldura-foto">
            <img
              src={fotoInicio}
              alt="Psicóloga Rayla Barros sentada em poltrona no consultório com postura serena e acolhedora"
              className="heroi__foto"
              width="1000"
              height="1500"
              fetchPriority="high"
            />
          </figure>
        </motion.div>
      </div>

      <div className="heroi__recorte" aria-hidden="true" />
    </section>
  );
}
