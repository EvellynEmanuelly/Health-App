# Health-App — Guia de Saúde Básica

Aplicativo web de saúde básica e primeiros socorros, pensado para celular:
conteúdo organizado por categorias, busca, favoritos e acessibilidade, sem
precisar de cadastro nem de servidor — tudo roda no navegador.

**▶ Rodando dentro do portfólio:** https://evellynemanuelly.github.io/projetos/health-app/

> **Aviso:** o conteúdo é informativo e **não substitui atendimento médico**.
> Em emergência, ligue **192** (SAMU), **193** (Bombeiros) ou **190** (Polícia Militar).

## Funcionalidades

- **9 categorias e 26 dicas** de saúde (primeiros socorros, doenças comuns,
  saúde mental, COVID-19, nutrição, atividade física, saúde da mulher, da
  criança e do idoso, entre outras), cada uma com instruções passo a passo e
  sinais de alerta.
- **Busca** nas dicas, ignorando acentos (buscar "engasgo" ou "queimadura"
  funciona com ou sem acento).
- **Vídeos das manobras:** nas dicas com técnica (engasgo em adulto, criança
  e bebê, sangramento e higiene das mãos), o card "Ver como faz" mostra um
  vídeo curto e gratuito de canal oficial (Ministério da Saúde/SAMU e
  Einstein), embutido do YouTube e carregado só ao tocar.
- **Favoritos** salvos no aparelho (localStorage), sem conta.
- **Números de emergência** com botão de ligar (SAMU 192, Bombeiros 193,
  Polícia Militar 190, Polícia Civil 197, Defesa Civil 199 e Centro de
  Toxicologia 0800 722 6001).
- **Multilíngue:** português, espanhol e inglês.
- **Tema claro/escuro**, seguindo o sistema ou a escolha da pessoa.
- **Acessibilidade:** tamanho da fonte, brilho da tela e leitura por voz
  (dois toques/cliques em um texto para ouvir), aplicados desde a abertura
  do app e salvos no aparelho.

## Tecnologias

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS 4 + componentes shadcn/ui (Radix UI)
- Lucide (ícones) e Geist (fonte)

Sem backend, sem banco de dados e sem rastreamento: as preferências ficam
apenas no localStorage do navegador.

## Como rodar

Pré-requisito: Node.js 18.17 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 no navegador.

Para produção:

```bash
npm run build
npm start
```

Verificação de tipos: `npm run typecheck`.

## Estrutura

- `app/` — layout raiz, página principal (navegação entre telas) e estilos globais
- `components/` — telas (início, categorias, categoria, detalhe, busca,
  favoritos, configurações), barra de navegação inferior e tema
- `components/ui/` — componentes de interface usados pelo app
- `data/health-data.tsx` — categorias e dicas de saúde
- `lib/` — traduções, dados traduzidos/busca, vídeos das manobras
  (`tip-videos.ts`) e preferências de acessibilidade
- `hooks/use-language.tsx` — idioma atual (contexto)
- `types/health.ts` — tipos compartilhados

## Segurança

- Headers de segurança (CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy` e `frame-ancestors 'self'`) definidos em
  `next.config.mjs` quando servido pelo Next.js.
- Dados lidos do localStorage são validados antes do uso.
- Nenhum HTML é injetado dinamicamente (`dangerouslySetInnerHTML` não é usado).

## Versão

2.2.3 — nome corrigido para Health-App; 2.2.2 — exclusão de perfis nas Configurações; 2.2.1 — saudação com o nome do perfil na tela inicial; 2.2.0 — conteúdo das dicas conferido contra fontes oficiais; 2.1.0 — perfil local (nome e avatar, sem conta) sobre a reformulação visual "azul saúde" (cabeçalhos em degradê, cards arredondados,
menu inferior em pílula flutuante), vídeos oficiais das manobras nas dicas e
tema escuro conferido em todas as telas.

## Histórico de versões

- **v2.2.3** (atual): nome corrigido para Health-App em todos os lugares. **v2.2.2**: exclusão de perfis, saudação na tela inicial, dicas auditadas, traduções completas e fontes oficiais. **v2.1.0**: perfil local com favoritos por perfil. **v2.0.0**: reformulação visual completa, menu pílula e vídeos oficiais das manobras — detalhes no [CHANGELOG.md](CHANGELOG.md).
- **v1.1.0**: base limpa, atualização de segurança e correções de bugs.
- **v1.0**: versão original, preservada inteira em [`legacy-v1/`](legacy-v1/).
