import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';
import fotoSobre from '../ativos/imagens/rayla-consultorio-mesa.webp';

export function SecaoSobre({ aoClicarNaoConfigurado }) {
  const { sobre } = configuracaoSite;

  return (
    <section id="sobre" className="sobre" aria-labelledby="titulo-sobre">
      <div className="recipiente sobre__grade">
        <Revelar className="sobre__midia" deslocamentoY={20}>
          <div className="sobre__arco" aria-hidden="true" />
          <figure className="sobre__moldura-foto">
            <img
              src={fotoSobre}
              alt="Rayla Barros sorrindo em seu consultório com estante de madeira ao fundo"
              className="sobre__foto"
              width="998"
              height="1500"
              loading="lazy"
            />
          </figure>
        </Revelar>

        <div className="sobre__conteudo">
          <Revelar>
            <span className="etiqueta">{sobre.etiqueta}</span>
          </Revelar>

          <Revelar atraso={0.08}>
            <h2 id="titulo-sobre" className="titulo-secao sobre__titulo">
              {sobre.titulo}
            </h2>
          </Revelar>

          <Revelar atraso={0.14}>
            <p className="sobre__destaque">{sobre.destaque}</p>
          </Revelar>

          {sobre.paragrafos.map((paragrafo, indice) => (
            <Revelar key={indice} atraso={0.18 + indice * 0.06}>
              <p className="sobre__paragrafo">{paragrafo}</p>
            </Revelar>
          ))}

          <Revelar atraso={0.28}>
            <dl className="sobre__credenciais">
              {sobre.credenciais.map((item) => (
                <div
                  key={item.rotulo}
                  className={`sobre__credencial ${
                    item.confirmado ? 'sobre__credencial--confirmada' : ''
                  }`}
                >
                  <dt>{item.rotulo}</dt>
                  <dd>{item.valor}</dd>
                </div>
              ))}
            </dl>
          </Revelar>

          <Revelar atraso={0.34} className="sobre__cta">
            <BotaoAgendamento
              texto={configuracaoSite.inicio.textoBotao}
              variante="primario"
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
