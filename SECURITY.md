# Segurança de VÉRDEA

1.0.0 · revisão local de Codex em 26/12/2026 · responsável operacional, canal privado e próxima data a definir pela agência antes de hospedar.

## Escopo e riscos OWASP

Demonstração estática. Ativos incluem fontes, imagens, código e integridade do build. Sem contas, servidor de aplicação, banco, pagamentos, formulários, APIs, cookies, persistência ou telemetria pela aplicação. Escolhas apenas em memória. Autorização de usuários, sessões, consultas, SSRF e retenção de cadastros não se aplicam. Antes de mudar o escopo, revisar arquitetura, consentimento, destino, retenção, descarte, terceiros, ameaças e falhas com aprovação registrada.

|Controle|Estado e referência|
|---|---|
|Injeção e destinos|Implementado em main.js com textContent, nós DOM, imagens fixas do HTML e âncoras internas. Sem leitura de parâmetros. Manter destinos fixos.|
|CSP meta|Presente antes dos recursos em index.html. Compatibilidade verificada no Chrome local em 26/12/2026, sem erros nos fluxos de test.mjs, evidencias/test-pages.txt. Sem teste de injeção.|
|Dependências e integridade|Versões exatas e package-lock.json. Build inspecionado, _headers, HTML, SVG, CSS, JS, WebP, fontes e licenças. Risco residual de pacote comprometido. npm audit com --omit=dev e --include=dev em 26/12/2026 retornou zero avisos nos dois escopos. Ver evidencias/audit-prod.json e audit-total.json. Sem atualização de pacotes.|
|Privacidade|Simulação sem envio, apenas respostas locais observadas na suíte. Rever logs, IP, terceiros e retenção do futuro provedor.|
|Infraestrutura|DNS, TLS, MFA, privilégio mínimo, branch protegida, backup e restauração planejados. Sem provedor, responsáveis ou aceite de risco definidos.|

## Cloudflare Pages e controles locais

Implementado em public/_headers conforme [documentação do Pages](https://developers.cloudflare.com/pages/configuration/headers/). O build emite cópia idêntica em dist. A regra /* cobre os ativos estáticos. Reavaliar se houver Functions.

- CSP HTTP repete a meta com frame-ancestors 'none'. Meta permanece antes dos recursos e não protege contra enquadramento sozinha.
- X-Frame-Options DENY e X-Content-Type-Options nosniff.
- Referrer-Policy no-referrer, Permissions-Policy bloqueando câmera, microfone, localização, pagamentos e USB. X-Robots-Tag noindex, nofollow complementa o HTML. Indexação bloqueada não restringe acesso.

Em 26/12/2026 test.mjs comparou a cópia e as políticas e serviu as seis regras em loopback. Sem violações CSP observadas no Chrome. O servidor simula a regra global e não valida o interpretador do provedor. Nenhum cabeçalho verificado na hospedagem. Após autorização e publicação, inspecionar respostas reais com curl.exe -I e DevTools, inclusive ativos, redirecionamentos e erros. Verificar certificado, renovação, redirecionamento HTTP para HTTPS e ausência de conteúdo misto. Só então avaliar [HSTS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/) com prazo inicial curto e ampliação gradual. Manter preload e includeSubDomains desativados até revisão específica.

## Revisão de exposição e CI

Inspeção local do código, inventário e busca de nomes sensíveis e padrões de chaves, tokens e senhas sem achados em evidencias/inspecao.txt. Busca heurística fora de node_modules, sem histórico Git, sem garantia contra segredos codificados. Conferir arquivos preparados antes de qualquer commit. Sem parâmetros externos, envio de contato ou credenciais de publicação. Aprovação visual e teste físico informados pelo responsável não validam infraestrutura.

Workflow com contents read, sem segredos ou publicação. SHAs completos conferidos nas tags oficiais de checkout v6.0.2 e setup-node v6.2.0. Execução e proteção de branch pendentes. Nunca dar acesso de produção a código de PR.

## Atualização e incidentes

Revisar alertas mensalmente e antes de liberar. Em relato privado registrar horário, URL e impacto sem dados pessoais, designar responsável, classificar e preservar evidência restrita. Suspender versão comprometida, renovar acessos expostos com o administrador e avaliar comunicações necessárias. Corrigir em branch, revisar lock, restaurar artefato íntegro, repetir testes e monitorar. Registrar cronologia, ações, prazos e encerramento.
