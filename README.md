# Gabriel Justin

Site comercial estático em Next.js. Contato aprovado: **+55 51 98440-2298**.

## Desenvolvimento e verificação

Use Node.js 24 e npm.

- npm ci
- npm test
- npm run typecheck
- npm run build
- npm run verify
- npm run preview (http://127.0.0.1:4173)
- npm audit --audit-level=high
- npm run check:headers -- https://gabriel-justin-site.vercel.app

O servidor de preview serve a exportação e replica os cabeçalhos de vercel.json; não representa a CDN ou o desempenho de produção.

## Domínio e indexação

Enquanto o endereço canônico terminar em .vercel.app, as páginas usam noindex e o sitemap fica sem URLs. Previews da Vercel também permanecem noindex, inclusive se houver domínio personalizado. O formulário, a privacidade e as demonstrações permanecem noindex em todos os ambientes.

Quando o domínio definitivo for comprado:

1. Conectar e verificar o domínio no projeto correto da Vercel, com HTTPS válido.
2. Definir NEXT_PUBLIC_SITE_URL como a origem HTTPS definitiva, sem caminho ou parâmetros, e fazer novo build de produção. Essa variável é pública, não é uma credencial.
3. Verificar canonical, og:url, imagem social, robots, sitemap e meta robots. A home só será indexável no domínio definitivo fora do ambiente preview.
4. Configurar os redirecionamentos dos aliases de produção de forma a não afetar previews.
5. Validar a URL definitiva e o sitemap no Search Console. Não submeter URLs imutáveis de deployments.

A configuração vive em lib/site.ts e lib/seo.ts. Não adicionar Disallow geral: os robôs precisam acessar as páginas para ler noindex.

## Condições comerciais

Landing page: a partir de R$ 600. Institucional: até cinco páginas, a partir de R$ 1.300. Dashboards: a partir de R$ 700, aumentando conforme as funcionalidades. Sistemas: sem preço fixo, valor conforme a necessidade (não publicar número). Domínio/hospedagem no primeiro ano; renovação R$ 300/ano. Domínio no nome do cliente, projeto inicial e renovação anual pagos por Pix (sem cartão por enquanto), conceito em até 48h e entrega em até sete dias úteis após confirmação e materiais. Não adicionar garantias ou serviços sem aprovação.

O que cada card informa em "Inclui" (textos aprovados, em `components/PricingTable.tsx`):

- Landing page: apresentação da oferta e do que está incluído; etapas e condições para contratar; botões de contato pelo WhatsApp.
- Site institucional: páginas para empresa, serviços e contato; menu de navegação entre as páginas; botões de contato pelo WhatsApp.
- Dashboard: indicadores e gráficos escolhidos junto com o cliente; telas organizadas para consultar no dia a dia; os dados do negócio reunidos em um só lugar.
- Sistema: telas e funções desenhadas a partir do processo do cliente; cadastros e acompanhamento do que ele precisa controlar; escopo definido depois da conversa.

Experiência informada na seção Sobre: "Trabalho com sites há cerca de um ano, aqui do Rio Grande do Sul", confirmada em 25/12/2026. Atualizar a frase com o passar do tempo.

## Briefing e privacidade

Sem opção de rascunho, respostas ficam apenas em memória. O visitante pode optar por sessionStorage nesta aba, com expiração em duas horas sem alterações e remoção acessível. Rascunhos são validados por versão, formato, tamanho, etapa e prazo; o navegador pode bloquear ou restaurar sessões segundo suas próprias regras.

As respostas são incluídas na URL do WhatsApp quando o visitante abre o link, antes da confirmação do envio. O usuário pode revisar/copiar o texto e utilizar o número visível caso o aplicativo não abra. Nunca registrar respostas, parâmetros de mensagem ou conteúdo do clipboard em analytics. O código atual não inclui analytics.

## Demonstrações

As duas páginas /demonstracoes/ são exemplos autorais de organização de conteúdo, claramente identificados. Não são clientes, projetos entregues ou resultados comerciais. Não substituir essa identificação por depoimentos fictícios. O único projeto real exibido é o dashboard Rocket TCG (print em `public/dashboard-rocket-tcg.webp`), identificado como "Projeto real" na seção de demonstrações.

## Segurança e manutenção

CI valida o lockfile, dependências, testes, tipos, exportação, termos comerciais e links. Cabeçalhos são configurados em vercel.json. A CSP limita objetos, base, enquadramento e envio de formulários; não é uma política estrita de scripts. HTTPS/HSTS e o cache efetivo devem ser verificados no host real.

CSS: foram removidas apenas regras de projetos antigos sem marcação correspondente. A cascata visual restante foi preservada para a Parte 1. A primeira tela entra em CSS, em 400ms por parte e 100ms entre elas (`app/Hero.module.css`). Abaixo dela, os blocos marcados com `data-reveal` surgem uma vez ao entrar na tela, em 400ms, com IntersectionObserver e Web Animations (`components/ScrollReveal.tsx` e `lib/motion.ts`). Preços, condições e perguntas frequentes ficam parados. Os títulos permanecem na árvore de acessibilidade; há limpeza ao navegar ou mudar a preferência de movimento. O movimento segue só a configuração do sistema (reduzir movimento): a página não tem controle próprio porque nada nela se move sozinho por mais de alguns instantes. GSAP e @gsap/react foram removidos.

A imagem de compartilhamento é gerada em public/social.png antes do build, com extensão PNG para que o host entregue o tipo de conteúdo correto. A fonte visual está em scripts/generate-social-image.mjs.
