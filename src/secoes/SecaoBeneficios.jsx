import { configuracaoSite } from '../config/configuracaoSite';
import { Revelar } from '../componentes/Revelar';
import fotoEditorial from '../ativos/imagens/rayla-estudio-perfil.webp';

export function SecaoBeneficios() {
  const { beneficiosTerapia } = configuracaoSite;

  return (
    <section
      id="psicoterapia"
      className="beneficios"
      aria-labelledby="titulo-beneficios"
    >
      <div className="recipiente beneficios__grade">
        <div className="beneficios__intro">
          <Revelar>
            <span className="etiqueta">{beneficiosTerapia.etiqueta}</span>
          </Revelar>

          <Revelar atraso={0.08}>
            <h2 id="titulo-beneficios" className="titulo-secao beneficios__titulo">
              {beneficiosTerapia.titulo}
            </h2>
          </Revelar>

          <Revelar atraso={0.14}>
            <p className="subtitulo-secao beneficios__descricao">
              {beneficiosTerapia.descricao}
            </p>
          </Revelar>

          <Revelar atraso={0.2} className="beneficios__envoltorio-foto">
            <figure className="beneficios__moldura-foto">
              <img
                src={fotoEditorial}
                alt="Retrato editorial da psicóloga Rayla Barros com olhar sereno"
                className="beneficios__foto"
                width="999"
                height="1500"
                loading="lazy"
              />
            </figure>
          </Revelar>
        </div>

        <ul className="beneficios__lista">
          {beneficiosTerapia.itens.map((item, indice) => {
            const possuiNumero = Boolean(item.numero && item.numero.trim());
            return (
              <Revelar
                key={item.titulo}
                como="li"
                atraso={indice * 0.06}
                className={`beneficios__item ${possuiNumero ? 'beneficios__item--numerado' : ''}`}
              >
                {possuiNumero && (
                  <span className="beneficios__numero" aria-hidden="true">
                    {item.numero}
                  </span>
                )}
                <div className="beneficios__corpo-item">
                  <h3 className="beneficios__titulo-item">{item.titulo}</h3>
                  <p className="beneficios__texto-item">{item.descricao}</p>
                </div>
              </Revelar>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
