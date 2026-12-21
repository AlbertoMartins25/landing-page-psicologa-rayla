import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';
import fotoChamadaFinal from '../ativos/imagens/rayla-poltrona-hero.webp';
import borboletaEscura from '../ativos/imagens/marca-borboleta-escura.png';

export function SecaoChamadaFinal({ aoClicarNaoConfigurado }) {
  const { chamadaFinal } = configuracaoSite;

  return (
    <section className="chamada-final" aria-labelledby="titulo-chamada-final">
      <div className="chamada-final__marca-dagua" aria-hidden="true">
        <img src={borboletaEscura} alt="" width="380" height="380" loading="lazy" />
      </div>

      <div className="recipiente chamada-final__grade">
        <Revelar className="chamada-final__midia" deslocamentoY={20}>
          <figure className="chamada-final__moldura-foto">
            <img
              src={fotoChamadaFinal}
              alt="Psicóloga Rayla Barros sorrindo de forma acolhedora sentada na poltrona do consultório"
              className="chamada-final__foto"
              width="1500"
              height="1000"
              loading="lazy"
            />
          </figure>
        </Revelar>

        <div className="chamada-final__conteudo">
          <Revelar>
            <span className="etiqueta">{chamadaFinal.etiqueta}</span>
          </Revelar>

          <Revelar atraso={0.08}>
            <h2 id="titulo-chamada-final" className="titulo-secao chamada-final__titulo">
              {chamadaFinal.titulo}
            </h2>
          </Revelar>

          <Revelar atraso={0.16}>
            <p className="subtitulo-secao chamada-final__descricao">
              {chamadaFinal.descricao}
            </p>
          </Revelar>

          <Revelar atraso={0.24} className="chamada-final__acoes">
            <BotaoAgendamento
              texto={chamadaFinal.textoBotao}
              variante="primario"
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
