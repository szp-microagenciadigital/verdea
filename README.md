# VÉRDEA — Residências autorais

Microagencia-Digital · demonstrativo 03 · v1.0.0 · 26/12/2026

Coleção residencial fictícia. Explore a seleção, filtre por suítes, abra uma ficha e simule interesse sem fornecer informações. Escopo em BRIEFING.md. Apenas ambiente local.

## Rodar no Windows

Node 26.15.1, npm 11.21.3 e package-lock.json. Execute na raiz, em PowerShell.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run build
npm.cmd run preview
```

Abra http://localhost:4173/ ou a URL indicada no terminal. Ctrl+C encerra. Com as dependências instaladas, use npm.cmd run dev para edição em http://localhost:5173/ e recarregue manualmente. HMR desativado para dispensar WebSocket. Para revisar a CSP use o build. A prévia exige HTTP.

## Arquitetura e manutenção

- index.html contém conteúdo, cartões e preços. Mantenha data-suites coerente com o texto e a ordem dos filtros em main.js. style.css reúne paleta, tipografia e composição responsiva. main.js controla fotos, filtros, diálogo nativo, menu e movimento.
- Vite (MIT) empacota módulos, comprime código e gera URLs na raiz e hashes. Base / e diretório estático static. Apenas dist constitui a entrega pública potencial.
- GSAP com ScrollTrigger, licença Standard sem cobrança indicada pelo pacote, fornece entrada e revelação opcionais. Única dependência de execução, incluída no bundle. Revisar licença em caso de mudança de uso.
- WOFF2 latinas variáveis do Fontsource, OFL 1.1. Arquivos e créditos em static/fonts. Ao atualizar os pacotes de desenvolvimento, renovar cópias e licenças. As quatro imagens arquitetônicas foram geradas por IA especificamente para este projeto demonstrativo, conforme confirmação do responsável. Os quatro PNGs de origem ficam apenas no ambiente local em public/images, fora do Git e do build, para preservar seus metadados de procedência sem divulgá-los. O clone usa as cópias WebP versionadas. Com os PNGs disponíveis, node photos.mjs usa Chrome local para refazer WebP com qualidade 0,87 e miniaturas de revisão. O hero usa a versão maior pelo recorte vertical.
- Playwright Core (Apache-2.0) automatiza Chrome instalado. @axe-core/playwright (MPL-2.0) auxilia a auditoria. Ferramentas locais sem assinatura. Após compilar, execute node test.mjs com porta 4192 livre. Consulte evidencias, CHECKLIST-ENTREGA.md e SECURITY.md.
- Repositório na branch main. Sem domínio ou URL definitiva do site. Canônica e prévia social adiadas. Não indexar. Antes de eventual publicação, obter autorização de publicação, revisar alterações e licenças, validar em homologação, identificar e arquivar dist com hash. Publicar somente o artefato aprovado e repetir testes. Em regressão, restaurar o último artefato aprovado e revalidar. Ainda não existe versão publicada.
- Revisão mensal sugerida de dependências e antes de cada entrega. Suporte, titularidade da hospedagem, canal privado e datas de revisão dependem de definição pela agência.

## Preparação do Cloudflare Pages

O responsável aprovou a etapa visual e funcional e confirmou teste em celular físico. A aprovação não inclui publicação. Codex repetiu a suíte local com toque emulado. Nenhum serviço foi configurado.

Para futura configuração, usar a raiz do projeto, Node 26.15.1, comando npm run build e saída dist. Servir em / sem prefixo. O plugin em vite.config.js emite public/_headers ao lado de index.html. Não enviar a raiz do projeto. A prévia do Vite não reproduz as regras do Pages. O servidor de test.mjs simula apenas a regra global atual e encerra ao fim.

Com a prévia encerrada, reproduzir a instalação acima e executar npm.cmd audit --omit=dev, npm.cmd audit --include=dev e node test.mjs após o build. Resultados em evidencias/audit-*.json, build-pages.txt e test-pages.txt. A suíte usa Chrome local e a porta 4192.

## Integração contínua

.github/workflows/ci.yml foi preparado para PRs e pushes na main, sem deploy, segredos, cache de pacotes ou persistência de credenciais. Usa Node 26.15.1 e Chromium Headless Shell da versão de Playwright do lock. Instala com npm ci sem scripts, audita, compila e testa. SHA de cada Action conferido com git ls-remote no repositório oficial em 26/12/2026. Repetir a conferência antes de atualizar os pins. O workflow ainda precisa de execução real com PR válido, falha controlada e revisão das permissões.

Após autorização e publicação, conferir a resposta real de /, CSS, JS, imagens e erros, HTTPS e cabeçalhos conforme SECURITY.md. Repetir fluxos e revisar cache e indexação.

A pasta evidencias fica apenas no ambiente local e é ignorada pelo Git. A suíte a cria ao executar. Os relatórios históricos não acompanham o clone.
