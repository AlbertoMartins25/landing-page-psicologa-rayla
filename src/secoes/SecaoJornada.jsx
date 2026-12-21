import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';

export function SecaoJornada({ aoClicarNaoConfigurado }) {
  const { jornada } = configuracaoSite;
  const possuiTitulo = Boolean(jornada.titulo && jornada.titulo.trim());

  return (
    <section
      id="como-funciona"
      className="jornada"
      aria-labelledby="titulo-jornada"
    >
      <div className="recipiente">
        <div
          className={`jornada__cabecalho ${
            possuiTitulo ? '' : 'jornada__cabecalho--compacto'
          }`}
        >
          <div>
            <Revelar>
              {possuiTitulo ? (
                <span className="etiqueta">{jornada.etiqueta}</span>
              ) : (
                <h2 id="titulo-jornada" className="etiqueta jornada__etiqueta-titulo">
                  {jornada.etiqueta}
                </h2>
              )}
            </Revelar>
            {possuiTitulo && (
              <Revelar atraso={0.08}>
                <h2 id="titulo-jornada" className="titulo-secao jornada__titulo">
                  {jornada.titulo}
                </h2>
              </Revelar>
            )}
          </div>
          <Revelar atraso={0.16} className="jornada__cabecalho-cta">
            <BotaoAgendamento
              texto={configuracaoSite.inicio.textoBotao}
              variante="primario"
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
          </Revelar>
        </div>

        <ol className="jornada__passos">
          {jornada.passos.map((passo, indice) => (
            <Revelar
              key={passo.numero}
              como="li"
              atraso={indice * 0.08}
              className="jornada__passo"
            >
              <div className="jornada__topo-passo">
                <span className="jornada__numero-passo" aria-hidden="true">
                  {passo.numero}
                </span>
                <span className="jornada__linha-passo" aria-hidden="true" />
              </div>
              <h3 className="jornada__titulo-passo">{passo.titulo}</h3>
              <p className="jornada__texto-passo">{passo.descricao}</p>
            </Revelar>
          ))}
        </ol>
      </div>
    </section>
  );
}
