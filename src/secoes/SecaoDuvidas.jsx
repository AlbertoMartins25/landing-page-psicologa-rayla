import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';

export function SecaoDuvidas() {
  const { duvidasFrequentes } = configuracaoSite;

  return (
    <section id="duvidas" className="duvidas" aria-labelledby="titulo-duvidas">
      <div className="recipiente duvidas__recipiente">
        <div className="duvidas__cabecalho">
          <Revelar>
            <span className="etiqueta etiqueta--escuro">{duvidasFrequentes.etiqueta}</span>
          </Revelar>
          <Revelar atraso={0.08}>
            <h2 id="titulo-duvidas" className="titulo-secao titulo-secao--claro duvidas__titulo">
              {duvidasFrequentes.titulo}
            </h2>
          </Revelar>
        </div>

        <Revelar atraso={0.14} className="duvidas__lista">
          {duvidasFrequentes.itens.map((item, indice) => (
            <details key={item.pergunta} className="duvidas__item" open={indice === 0}>
              <summary className="duvidas__pergunta">
                <span className="duvidas__texto-pergunta">{item.pergunta}</span>
              </summary>
              <div className="duvidas__resposta">
                <p>{item.resposta}</p>
              </div>
            </details>
          ))}
        </Revelar>
      </div>
    </section>
  );
}
