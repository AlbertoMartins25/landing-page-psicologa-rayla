import { Video, MapPin } from 'lucide-react';
import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';
import { BotaoAgendamento } from '../componentes/BotaoAgendamento';
import fotoModalidades from '../ativos/imagens/rayla-tablet-online.webp';

export function SecaoModalidades({ aoClicarNaoConfigurado }) {
  const { modalidades } = configuracaoSite;

  return (
    <section
      id="atendimento"
      className="modalidades"
      aria-labelledby="titulo-modalidades"
    >
      <div className="recipiente modalidades__grade">
        <div className="modalidades__conteudo">
          <Revelar>
            <span className="etiqueta">{modalidades.etiqueta}</span>
          </Revelar>

          <Revelar atraso={0.08}>
            <h2 id="titulo-modalidades" className="titulo-secao modalidades__titulo">
              {modalidades.titulo}
            </h2>
          </Revelar>

          <Revelar atraso={0.14}>
            <p className="subtitulo-secao modalidades__descricao">
              {modalidades.descricao}
            </p>
          </Revelar>

          <div className="modalidades__lista">
            {modalidades.itens.map((item, indice) => {
              const Icone = indice === 0 ? Video : MapPin;
              return (
                <Revelar
                  key={item.titulo}
                  atraso={0.18 + indice * 0.08}
                  className="bloco-modalidade"
                >
                  <div className="bloco-modalidade__icone" aria-hidden="true">
                    <Icone size={20} strokeWidth={1.6} />
                  </div>
                  <div className="bloco-modalidade__corpo">
                    <h3 className="bloco-modalidade__titulo">{item.titulo}</h3>
                    <p className="bloco-modalidade__texto">{item.descricao}</p>
                    <p className="bloco-modalidade__detalhes">{item.detalhes}</p>
                  </div>
                </Revelar>
              );
            })}
          </div>

          <Revelar atraso={0.34} className="modalidades__cta">
            <BotaoAgendamento
              texto="Consultar disponibilidade"
              variante="primario"
              aoClicarNaoConfigurado={aoClicarNaoConfigurado}
            />
          </Revelar>
        </div>

        <Revelar className="modalidades__midia" atraso={0.14} deslocamentoY={22}>
          <figure className="modalidades__moldura-foto">
            <img
              src={fotoModalidades}
              alt="Psicóloga Rayla Barros com tablet, representando a praticidade e organização do acompanhamento psicológico"
              className="modalidades__foto"
              width="999"
              height="1500"
              loading="lazy"
            />
          </figure>
        </Revelar>
      </div>
    </section>
  );
}
