# Landing Page Institucional — Psicóloga Rayla Barros (CRP 22/08476)

Landing page institucional desenvolvida em **React + JavaScript (JSX) + Vite + CSS moderno**, baseada na identidade visual oficial da psicóloga Rayla Barros (`#730064`, `#DBA2E9`, `#F3F0F7`) e nas fotografias fornecidas na pasta `fotos/`.

## Execução local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Atualização de informações profissionais e WhatsApp

Todos os textos institucionais, links de contato, perguntas frequentes e credenciais estão centralizados em:

- `src/config/configuracaoSite.js`

### Configurar o WhatsApp oficial

Em `src/config/configuracaoSite.js`, preencha `whatsapp.numeroTelefone` apenas com dígitos (código do país `55` + DDD + número):

```js
whatsapp: {
  numeroTelefone: '5598999999999',
  mensagemPadrao:
    'Olá, Rayla! Tudo bem? Conheci seu trabalho através do seu site e gostaria de saber mais sobre o atendimento psicológico e verificar a disponibilidade para agendar uma consulta.',
},
```

Enquanto `numeroTelefone` permanecer vazio, os botões de agendamento exibem um aviso elegante com a prévia da mensagem, evitando redirecionar visitantes a um número fictício.

### Campos opcionais a preencher quando confirmados

No mesmo arquivo `src/config/configuracaoSite.js`:

- `redesSociais.instagramUsuario` e `redesSociais.instagramUrl`
- `sobre.credenciais` (formação acadêmica, abordagem terapêutica e experiência clínica)
- `modalidades.itens` (endereço presencial ou horários, se aplicável)

## Estrutura do projeto

```text
├── fotos/                 # Arquivos originais preservados
├── public/
│   └── favicon.png        # Favicon gerado a partir do logotipo oficial
└── src/
    ├── ativos/imagens/    # Fotografias otimizadas em WebP e logotipos transparentes
    ├── componentes/       # Cabecalho, BotaoAgendamento, Revelar, WhatsAppFlutuante, ModalAvisoWhatsApp
    ├── config/            # configuracaoSite.js (WhatsApp, textos e credenciais)
    ├── secoes/            # SecaoInicio, SecaoSobre, SecaoBeneficios, SecaoModalidades, SecaoJornada, SecaoDuvidas, SecaoChamadaFinal, SecaoRodape
    ├── estilos/           # variaveis.css, global.css, secoes.css
    ├── Aplicacao.jsx      # Composição principal da página
    └── principal.jsx      # Ponto de entrada do React
```
