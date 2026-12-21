import { useState } from 'react';
import { Cabecalho } from './componentes/Cabecalho';
import { WhatsAppFlutuante } from './componentes/WhatsAppFlutuante';
import { ModalAvisoWhatsApp } from './componentes/ModalAvisoWhatsApp';
import { SecaoInicio } from './secoes/SecaoInicio';
import { SecaoSobre } from './secoes/SecaoSobre';
import { SecaoBeneficios } from './secoes/SecaoBeneficios';
import { SecaoModalidades } from './secoes/SecaoModalidades';
import { SecaoJornada } from './secoes/SecaoJornada';
import { SecaoDuvidas } from './secoes/SecaoDuvidas';
import { SecaoChamadaFinal } from './secoes/SecaoChamadaFinal';
import { SecaoRodape } from './secoes/SecaoRodape';

export default function Aplicacao() {
  const [avisoWhatsApp, setAvisoWhatsApp] = useState({ aberto: false, mensagem: '' });

  const abrirAvisoWhatsAppNaoConfigurado = (mensagem = '') => {
    setAvisoWhatsApp({ aberto: true, mensagem });
  };

  return (
    <>
      <a href="#conteudo-principal" className="pular-conteudo">
        Pular para o conteúdo principal
      </a>

      <Cabecalho aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />

      <main id="conteudo-principal">
        <SecaoInicio aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />
        <SecaoSobre aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />
        <SecaoBeneficios />
        <SecaoModalidades aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />
        <SecaoJornada aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />
        <SecaoDuvidas />
        <SecaoChamadaFinal aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />
      </main>

      <SecaoRodape aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />

      <WhatsAppFlutuante aoClicarNaoConfigurado={abrirAvisoWhatsAppNaoConfigurado} />

      <ModalAvisoWhatsApp
        aberto={avisoWhatsApp.aberto}
        mensagem={avisoWhatsApp.mensagem}
        aoFechar={() => setAvisoWhatsApp({ aberto: false, mensagem: '' })}
      />
    </>
  );
}
