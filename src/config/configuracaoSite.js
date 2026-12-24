/**
 * Configuração centralizada do site da Psicóloga Rayla Barros.
 *
 * INSTRUÇÕES DE ATUALIZAÇÃO:
 * 1. Para ativar o direcionamento direto ao WhatsApp, preencha `whatsapp.numeroTelefone`
 *    apenas com dígitos, incluindo código do país (55) + DDD + número.
 *    Exemplo: '5598999999999'
 * 2. Atualize os dados de formação, abordagem terapêutica, experiência, Instagram
 *    e endereço/horários assim que forem oficialmente confirmados pela profissional.
 */

export const configuracaoSite = {
  profissional: {
    nome: 'Rayla Barros',
    cargo: 'Psicóloga',
    crp: 'CRP 22/08476',
    tituloCompleto: 'Rayla Barros — Psicóloga | CRP 22/08476',
  },

  whatsapp: {
    // Número configurado para testes (+55 98 98207-5157) — somente dígitos, com 55 + DDD.
    numeroTelefone: '5598982075157',
    mensagemPadrao:
      'Olá, Rayla! Tudo bem? Conheci seu trabalho através do seu site e gostaria de saber mais sobre o atendimento psicológico e verificar a disponibilidade para agendar um atendimento.',
  },

  redesSociais: {
    instagramUsuario: '@psi_raylabarros',
    instagramUrl: 'https://www.instagram.com/psi_raylabarros/',
    email: 'raylabarrospsicologia@gmail.com',
  },

  navegacao: [
    { rotulo: 'Início', destino: '#inicio' },
    { rotulo: 'Sobre mim', destino: '#sobre' },
    { rotulo: 'Atendimento', destino: '#atendimento' },
    { rotulo: 'Dúvidas frequentes', destino: '#duvidas' },
  ],

  inicio: {
    etiqueta: 'Psicóloga Clínica • CRP 22/08476',
    tituloLinha1: 'Um espaço de acolhimento',
    tituloLinha2: 'para cuidar de você!',
    subtitulo:
      'Psicoterapia conduzida com ética, escuta qualificada e sensibilidade. Um lugar seguro para compreender suas emoções, fortalecer sua autonomia e atravessar momentos difíceis com cuidado.',
    textoBotao: 'Agendar meu atendimento',
    textoLinkSecundario: 'Conhecer a psicóloga',
  },

  sobre: {
    etiqueta: 'Sobre a psicóloga',
    titulo: 'Escuta acolhedora, ética profissional e cuidado singular',
    destaque:
      'Olá, sou Rayla Barros, psicóloga inscrita no CRP 22/08476. Acredito na psicoterapia como um espaço de encontro genuíno, onde cada história é escutada e respeitada.',
    paragrafos: [
      'O processo terapêutico oferece um ambiente seguro para olhar com mais clareza para aquilo que afeta, reconhecer padrões e construir caminhos mais saudáveis na relação consigo mesmo e com o mundo.',
      'Meu compromisso é oferecer um acompanhamento humano, ético e individualizado, pautado pelo respeito à singularidade de cada pessoa e pelas diretrizes do Código de Ética Profissional do Psicólogo.',
    ],
    // Campos estruturados para preenchimento com dados específicos da profissional
    // (ex.: instituição de ensino, abordagem teórica e especializações)
    credenciais: [
      {
        rotulo: 'Registro Profissional',
        valor: 'CRP 22/08476',
        confirmado: true,
      },
      {
        rotulo: 'Formação',
        valor: 'Graduada em Psicologia\nPós-graduanda em Psicologia da Saúde',
        confirmado: true,
      },
      {
        rotulo: 'Abordagem',
        valor: 'Analítico-comportamental',
        confirmado: true,
      },
      {
        rotulo: 'Atuação',
        valor: 'Acompanhamento psicoterápico mediante agendamento prévio',
        confirmado: true,
      },
    ],
  },

  beneficiosTerapia: {
    etiqueta: 'Como a psicoterapia pode ajudar',
    titulo: 'Possibilidades de cuidado ao longo do processo terapêutico',
    descricao:
      'A psicoterapia não oferece fórmulas prontas, nem promessas imediatas. Ela constrói, junto com você, um espaço de reflexão, acolhimento e desenvolvimento emocional.',
    itens: [
      {
        numero: '',
        titulo: 'Autoconhecimento',
        descricao:
          'Um convite para compreender melhor seus sentimentos, valores, limites e escolhas, fortalecendo a consciência sobre a própria história.',
      },
      {
        numero: '',
        titulo: 'Desenvolvimento emocional',
        descricao:
          'Espaço para nomear emoções difíceis, ampliar a regulação emocional e lidar com frustrações.',
      },
      {
        numero: '',
        titulo: 'Relacionamentos',
        descricao:
          'Reflexão sobre vínculos afetivos, familiares e profissionais, favorecendo comunicação mais clara e limites saudáveis.',
      },
      {
        numero: '',
        titulo: 'Autoestima',
        descricao:
          'Cuidado voltado à construção de uma relação mais gentil consigo mesmo, questionando autocobranças excessivas e inseguranças.',
      },
      {
        numero: '',
        titulo: 'Mudanças e transições',
        descricao:
          'Acompanhamento em fases de recomeços, decisões importantes ou transformações que pedem escuta e reorganização.',
      },
    ],
  },

  modalidades: {
    etiqueta: 'Modalidade de atendimento',
    titulo: 'Flexibilidade e acolhimento para o seu momento',
    descricao:
      'Consulte a disponibilidade dos horários de atendimento diretamente pelo WhatsApp.',
    itens: [
      {
        etiqueta: 'Modalidade',
        titulo: 'Atendimento Online',
        descricao:
          'Sessões realizadas por videochamada em ambiente privativo, seguindo as normativas do Conselho Federal de Psicologia para serviços mediados por tecnologia.',
        detalhes: 'Consulte horários e orientações técnicas no agendamento.',
      },
    ],
  },

  jornada: {
    etiqueta: 'Como funciona o atendimento',
    passos: [
      {
        numero: '01',
        titulo: 'Entre em contato pelo WhatsApp',
        descricao:
          'Envie uma mensagem inicial clicando em qualquer botão de agendamento desta página.',
      },
      {
        numero: '02',
        titulo: 'Verifique a disponibilidade',
        descricao:
          'Alinhamos os dias, horários disponíveis e esclarecemos dúvidas iniciais sobre o formato das sessões.',
      },
      {
        numero: '03',
        titulo: 'Agende seu atendimento',
        descricao:
          'Com o horário definido, você recebe todas as orientações necessárias para o seu primeiro encontro.',
      },
      {
        numero: '04',
        titulo: 'Inicie seu acompanhamento',
        descricao:
          'Começamos um processo terapêutico construído no seu ritmo, com sigilo, escuta e continuidade.',
      },
    ],
  },

  duvidasFrequentes: {
    etiqueta: 'Dúvidas frequentes',
    titulo: 'Informações importantes antes da sua primeira sessão',
    itens: [
      {
        pergunta: 'Como funciona a primeira sessão?',
        resposta:
          'A primeira sessão é um encontro inicial de acolhimento e escuta. É o momento de conversar sobre o que motivou a busca pela psicoterapia, conhecer como o acompanhamento é conduzido e tirar dúvidas sobre o funcionamento das sessões. O processo é guiado com cautela e respeito.',
      },
      {
        pergunta: 'Qual é a duração de uma sessão?',
        resposta:
          'As informações específicas sobre duração, frequência recomendada e valores das sessões são compartilhadas de forma transparente diretamente no contato inicial pelo WhatsApp.',
      },
      {
        pergunta: 'Como agendar um atendimento?',
        resposta:
          'O agendamento é feito diretamente pelo WhatsApp. Basta clicar no botão “Agendar meu atendimento”, enviar a mensagem pronta ou escrever sua dúvida.',
      },
      {
        pergunta: 'Como funciona o sigilo profissional?',
        resposta:
          'O sigilo é um pilar fundamental da psicologia clínica, garantido pelo Código de Ética Profissional do Psicólogo (Art. 9º). Tudo o que é compartilhado em sessão é tratado com confidencialidade e respeito absoluto à sua privacidade.',
      },
    ],
  },

  chamadaFinal: {
    etiqueta: 'Dê o primeiro passo',
    titulo: 'Cuidar de si também é um gesto de coragem',
    descricao:
      'Se você sente que este é o momento de buscar escuta e acolhimento profissional, te convido a dar este primeiro passo.',
    textoBotao: 'Agendar meu atendimento',
  },

  rodape: {
    infoAtendimento:
      'Atendimento mediante agendamento. Informações sobre valores, datas e horários são confirmadas pelo WhatsApp.',
    notaEtica:
      'Atendimento pautado pelo Código de Ética Profissional do Psicólogo (CFP). Este site tem caráter informativo e não substitui atendimento de urgência ou emergência. Em caso de crise, procure o CVV (ligue 188) ou um serviço de emergência.',
  },
};

/**
 * Verifica se o número oficial do WhatsApp já foi configurado.
 */
export function whatsappConfigurado() {
  const digitos = (configuracaoSite.whatsapp.numeroTelefone || '').replace(/\D/g, '');
  return digitos.length >= 12;
}

/**
 * Constrói a URL oficial do WhatsApp com mensagem codificada via encodeURIComponent().
 * Retorna null quando o número oficial ainda não foi configurado, evitando redirecionar a um número fictício.
 */
export function obterLinkWhatsApp(mensagemPersonalizada) {
  if (!whatsappConfigurado()) {
    return null;
  }
  const digitos = configuracaoSite.whatsapp.numeroTelefone.replace(/\D/g, '');
  const mensagem = mensagemPersonalizada || configuracaoSite.whatsapp.mensagemPadrao;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
