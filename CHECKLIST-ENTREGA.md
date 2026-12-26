# Checklist de entrega · VÉRDEA

1.0.0 · 26/12/2026 · Codex · Windows, Chrome headless 159.0.8154.113 · http://127.0.0.1:4192/ temporário. Reprodução com npm.cmd run build e node test.mjs.

## Execução

|Ambiente e passos|Esperado|Observado|Evidência|
|---|---|---|---|
|Windows, Node 26.15.1, Vite 8.4.6, compilar e listar dist|Artefato local sem originais|Aprovado, 10 módulos e recursos relativos|evidencias/build.txt e dist/index.html|
|1440×900 e 1024×900, mouse, modos normal e reduzido|Trocar fotos, ir às residências, filtrar, abrir cada ficha, simular contato, voltar ao topo|Aprovado nos fluxos automatizados, 1 cartão por filtro e 3 em Todas, título da ficha correspondente|test.mjs e evidencias/test-pages.txt|
|Mesmos desktops, focar controles, Shift+Tab, Espaço, Tab, Enter, Escape|Operar fotos, filtro, ficha e simulação, foco inicial em fechar e retorno ao cartão|Aprovado no percurso testado|evidencias/test-pages.txt|
|320×680, 390×900 e 768×900, toque emulado nos dois modos|Abrir menu, navegar ao catálogo, repetir fluxos, fechar menu com Escape|Aprovado na emulação|evidencias/test-pages.txt|
|Cinco larguras, medir documento, fontes, opacidade, decodificação de imagens e erros|Sem excesso horizontal na abertura, 3 fontes, título e grade visíveis, sem erro CSP|Aprovado. Título com opacidade inicial parcial ou zero no modo normal e 1 no reduzido. Sem erros ou avisos de console ou respostas externas observadas|evidencias/test-pages.txt e JPGs de abertura e catálogo|
|axe na página inicial, modo normal|Zero violações detectadas|Execução com cinco resultados vazios|linhas axe em evidencias/test-pages.txt|

O registro mostra navegador, largura, preferência, opacidade inicial, depois largura do documento, fontes carregadas, opacidade final e erros. Fluxos OK indica conclusão das asserções. Revisão visual por amostragem, incluindo catálogo em 390 e 1024. Conferidos nomes, preços, aviso fictício, idioma, descrição, favicon, noindex e fontes OFL. Controle de CSP e plano de hospedagem em SECURITY.md.

## Pendências e limites

- [ ] Rotação documentada, fluidez em aparelho físico pelo Codex, outros navegadores, leitor de tela, zoom de 200%, contraste manual completo, todos os links por teclado e mouse, histórico e recarga por âncora. A varredura automática não certifica WCAG.
- [ ] Rede lenta, 404 de hospedagem, cache, LCP, CLS, INP e orçamento de desempenho. Sem dados de campo.
- [ ] Revisão independente, autorização de publicação do site e suporte.
- [ ] Execução remota da CI, domínio, HTTPS, cabeçalhos HTTP, restauração e testes pós-publicação fora desta entrega. Plano no README.
- N/A para formulários, teclado de digitação, falha de envio, integrações, links externos, pausa automática e estado vazio. Não há entrada de dados, avanço automático ou combinação sem resultados.

## Preparação para Pages · 26/12/2026

- [x] Responsável confirmou aprovação visual e funcional e teste em celular físico na conversa. Modelo, navegador e roteiro não informados. Codex utilizou emulação na rodada atual.
- [x] Codex executou npm ci pelo lock após interromper a prévia que bloqueava módulos no Windows. Build para / com dist/_headers idêntico, WebP, fontes, licenças, favicon, HTML, CSS e JS. Ver evidencias/build-pages.txt.
- [x] npm audit de produção e conjunto com desenvolvimento retornaram zero vulnerabilidades conhecidas. Ver evidencias/audit-prod.json e audit-total.json. Inspeção de credenciais em evidencias/inspecao.txt.
- [x] Dez fluxos locais com seis cabeçalhos simulados. Carrossel com quatro imagens, retorno circular nos dois sentidos, filtros, fichas, confirmação de simulação, opacidade de entrada e final, sem violações CSP registradas. Ver evidencias/test-pages.txt.
- [x] Tags oficiais das duas Actions verificadas com git ls-remote. Workflow preparado e revisado localmente, sem execução no GitHub.
- [ ] Após autorização, validar entrega de cabeçalhos na hospedagem, HTTPS e plano HSTS. Ver SECURITY.md. Evidências anteriores em build.txt e test.txt pertencem à configuração anterior.
