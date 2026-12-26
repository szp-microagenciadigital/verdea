# Instruções permanentes para o Codex

Copie este arquivo para a raiz de cada novo projeto antes de começar. Leia as instruções locais e o briefing aprovado. Trabalhe só no projeto autorizado. Registre decisões específicas no README e riscos no SECURITY.md.

## Arquitetura e código

- Prefira HTML semântico, CSS e JavaScript estáticos quando suficientes. Use Vite se a compilação trouxer benefício demonstrável. Justifique cada dependência ou serviço, inclusive custo, licença e manutenção. Evite recursos pagos dispensáveis.
- Antes de implementar autenticação, pagamentos, tratamento de dados pessoais (inclusive formulários e métricas) ou backend reais, faça revisão específica de arquitetura e segurança. Mapeie dados, consentimento quando aplicável, retenção, terceiros, fronteiras de confiança, autorização no servidor e resposta a falhas. Aguarde aprovação registrada. Em demos, use dados fictícios e identifique simulações.
- Organize por responsabilidade. Prefira funções curtas, nomes claros e CSS com variáveis para decisões recorrentes. Elimine código morto e duplicação. Documente decisões difíceis. Preserve caminhos relativos e teste a subpasta de publicação.
- Use uma branch por mudança, commits pequenos quando autorizados e revisão por pull request. Confira status e diff, preserve alterações alheias e exclua segredos e artefatos. Não force push, descarte trabalho, publique ou altere infraestrutura sem autorização.

## Direção de arte e experiência

- Defina composição, tipografia, cor, ritmo, fotografia e movimento conforme o público e a marca. Preserve a liberdade visual de cada projeto. Revise alinhamento, hierarquia, legibilidade e estados de foco, toque, erro e carregamento.
- Faça o layout se adaptar ao conteúdo, de telas estreitas ao desktop. Evite cortes, rolagem horizontal involuntária e ações exclusivas por hover. Use imagens licenciadas, comprimidas, com dimensões reservadas, srcset e sizes quando úteis. Adie imagens fora da primeira tela e priorize a imagem principal.
- Busque WCAG 2.2 AA. Use controles nativos, títulos em ordem lógica, idioma correto, rótulos, alternativas textuais, contraste e foco visível. Garanta uso por teclado, zoom e leitor de tela.
- Anime com transform e opacity quando possível. Verifique fluidez durante rolagem e toque. Com prefers-reduced-motion: reduce, desative paralaxe, rolagem suave e movimentos dispensáveis em CSS e JS. Mantenha o conteúdo disponível.
- Para SEO, revise título e descrição por página, URL canônica, links rastreáveis, compartilhamento e indexação conforme o ambiente. Use dados estruturados somente quando correspondam ao conteúdo real.

## Segurança

- Revise os riscos aplicáveis do OWASP Top 10 e registre controles e limites. Trate URLs, parâmetros, armazenamento local e respostas externas como entradas não confiáveis.
- Previna XSS com textContent, criação de elementos e codificação adequada ao contexto. Valide protocolos e destinos antes de atribuir URLs. Evite innerHTML com dados externos, eval e eventos inline. Se HTML externo for indispensável, use sanitização mantida e revisada.
- Inventarie origens necessárias. Prefira CSP por cabeçalho HTTP. Comece com default-src 'self', object-src 'none' e base-uri 'self', ajuste form-action, scripts, estilos, fontes, imagens e conexões ao fluxo real. Restrinja frame-ancestors no cabeçalho. Evite curingas, unsafe-inline e unsafe-eval. Extraia scripts e estilos inline. Teste integrações e console na versão publicada.
- Se a hospedagem só aceitar meta, coloque a política no início do head antes dos recursos. Meta só cobre conteúdo posterior e não suporta frame-ancestors nem Report-Only. Registre lacunas. CSP complementa a prevenção de XSS.
- Nunca solicite ou registre credenciais. Não exponha segredos em código, variáveis VITE_*, logs, capturas, histórico ou builds. Use gestão de segredos no servidor e privilégio mínimo. Revise dependências e mantenha o arquivo de lock do gerenciador escolhido.

## Evidências obrigatórias

Execute o CHECKLIST-ENTREGA.md em cada entrega. Em desktop, teste cada ação com mouse e teclado, inclusive Tab, Shift+Tab, Enter, Espaço e Escape conforme o controle. Em celular físico, teste toque, rolagem, rotação e teclado virtual. Em ambos, confira menu, links, botões, modais, carrosséis, formulários, erros, retorno de foco e destino final quando presentes. Repita com movimento reduzido.

Registre versão, dispositivo, navegador, passos, resultado esperado e observado e evidência sem dados pessoais. Não declare testes executados ou aprovados sem evidência. Marque bloqueios como não verificados e explique o motivo. Emulação não substitui celular físico.

Referências de implementação · [OWASP sobre XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) e [MDN sobre CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).
