# Changelog

## v2.2.3 — nome corrigido: Health-App (2026-12-27)

- Grafia corrigida de Heath para Health em todos os lugares: nome do projeto, pacote, textos, card e links do portfólio.
- App agora em https://evellynemanuelly.github.io/projetos/health-app/ — o endereço antigo /projetos/heath-app/ redireciona para o novo.
- Sem mudança visual ou de conteúdo; perfis e favoritos salvos no aparelho são mantidos.

## v2.2.2 — excluir perfis (2026-12-26)

- Configurações ganhou a lista de perfis do aparelho com exclusão por perfil e confirmação clara; excluir apaga os favoritos daquele perfil e, se for o perfil ativo, volta para a tela de entrada. Nos 3 idiomas.

## v2.2.1 — saudação na tela inicial (2026-12-26)

- Mensagem "Olá, (nome)" no cabeçalho da tela inicial com o avatar do perfil local ativo; visitante vê "Olá, visitante". Nos 3 idiomas (Olá/Hola/Hello).

## v2.2.0 — conteúdo conferido (2026-12-26)

- Auditoria das 26 dicas contra fontes oficiais (Ministério da Saúde, SAMU, OMS, INCA, SBP): primeiros socorros, engasgo, queimaduras (~20 min), COVID (Nota Técnica 5/2026), conscientização das mamas (INCA), febre infantil, vacinação, atividade física (OMS) e medicação no idoso corrigidos/atualizados.
- Traduções completas nos 3 idiomas (antes só 7 dicas e 4 categorias traduzidas).
- Fonte oficial por dica quando aplicável e aviso de que o app não substitui atendimento médico (192 em emergência).

## v2.1.0 — perfil local (2026-12-26)

- Tela de entrada com perfis do aparelho: criar perfil só com nome e avatar (cor + ícone escolhíveis), sem PIN e sem conta externa; opção de entrar como visitante.
- Favoritos separados por perfil; favoritos salvos antes dos perfis migram automaticamente para o primeiro perfil criado, sem perda.
- Trocar de perfil e sair do perfil nas Configurações, com aviso de que o perfil fica só neste aparelho (pt/es/en).
- Dados de perfil e favoritos validados na leitura do armazenamento local.

## v2.0.0 — reformulação visual e vídeos das manobras (2026-12-26)

- Identidade visual nova "azul saúde": cabeçalhos em degradê azul→ciano com cantos arredondados, título sempre abaixo dos ícones, cards arredondados e ícones em círculos coloridos em todas as telas (início, categorias, categoria, detalhe, busca, favoritos e configurações).
- Menu inferior em pílula flutuante moderna, com a aba ativa destacada.
- Busca em pílula flutuante e estados vazios caprichados (busca e favoritos), nos 3 idiomas.
- Vídeos oficiais gratuitos do YouTube nas dicas com manobra, no card "Ver como faz" (só carrega ao tocar, com aviso de ligar 192 primeiro): engasgo em adulto, criança e bebê (Ministério da Saúde/SAMU), sangramento (Einstein) e higiene das mãos (SAMU).
- Tema escuro conferido em todas as telas; contadores dos cards de categorias afastados da descrição e alinhados embaixo.

## v1.1.0 — limpeza, segurança e correções (2026-12-25)

- Base limpa: componentes de interface 52 → 6 (só os usados), dependências 60 → 19, remoção dos rastros do v0, placeholders e do rastreador da Vercel.
- Next.js 14.2.16 → 14.2.35 (correção de segurança), React 18.3.1, versões fixas e validação de tipos religada no build.
- Headers de segurança (CSP etc.) e validação de tudo que é salvo no aparelho (favoritos, tema, idioma, acessibilidade).
- Correções de bugs: favoritos apagados ao abrir, botão de ligar da emergência, acessibilidade desde a abertura, navegação/voltar, busca sem acento, tema do sistema, idioma da página, teclado e rótulos de acessibilidade.
- App compilado dentro do portfólio: https://evellynemanuelly.github.io/projetos/heath-app/
- README reescrito, com aviso de que o conteúdo não substitui atendimento médico.

## v1.0 — versão original

- Primeira versão do Guia de Saúde Básica (Next.js 14 + shadcn/ui, gerada com apoio de IA/v0): 9 categorias, 26 dicas, busca, favoritos, temas, multilíngue e acessibilidade.
- Preservada inteira em [`legacy-v1/`](legacy-v1/), como estava.
