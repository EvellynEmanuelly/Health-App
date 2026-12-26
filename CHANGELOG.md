# Changelog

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
