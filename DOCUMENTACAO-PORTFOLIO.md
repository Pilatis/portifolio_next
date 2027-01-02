# Documentação do Portfólio

Estrutura do site: seções, rotas, onde ficam os dados e como adicionar conteúdo.
Para o tom dos textos, ver `CONTEXTO-CONTEUDO-PORTFOLIO.md`. Para o conteúdo de carreira, ver [`docs/`](./docs/README.md).

> Última revisão: dezembro de 2026.

---

## Visão geral

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript.
- **Estilo:** Tailwind CSS, componentes Aceternity UI, Framer Motion / Motion.
- **Idiomas:** PT e EN, troca via `LanguageSwitcher` (`context/LanguageContext.tsx`).
- **Modos de visualização:** Recrutador e Técnico, via `ViewModeSwitcher` (`context/ViewModeContext.tsx`).
- **Deploy:** automático na Vercel a cada push em `main` no GitHub (`Pilatis/portifolio_next`).
- **Produção:** https://portifolio-lucas-pilati.vercel.app/

---

## Rotas

| Rota | Arquivo | Conteúdo |
|------|---------|----------|
| `/` | `app/page.tsx` | Home com todas as seções |
| `/projects` | `app/projects/page.tsx` | Lista completa de projetos com busca |
| `/{projectId}` | `app/[projectId]/page.tsx` | Detalhe de um case de cliente |
| `/brands/{brandId}` | `app/brands/[brandId]/page.tsx` | Detalhe de uma marca própria |
| `/experience/{id}` | `app/experience/[id]/page.tsx` | Detalhe de uma experiência |
| `/certifications` | `app/certifications/page.tsx` | Todas as certificações, com busca e filtro |
| `/certifications/{id}` | `app/certifications/[id]/page.tsx` | Detalhe de uma certificação |
| `/principles` | `app/principles/page.tsx` | Todos os princípios de engenharia |

**Deep links na home:** `/#about`, `/#brands`, `/#brand-{id}`, `/#projects`, `/#project-{id}`, `/#certifications`, `/#principles`, `/#contact`.

---

## Seções da home (ordem)

| # | Seção | Componente | Dados |
|---|-------|------------|-------|
| 1 | Hero | `Hero.tsx` | `hero` (translations) |
| 2 | Sobre | `About.tsx` | `aboutMe` + `about` |
| 3 | Grid (bento) | `Grid.tsx` | `gridItems` + `grid.items` |
| 4 | Marcas & Produtos | `BrandsProducts.tsx`, `BrandProductCard.tsx` | `brandProducts` + `brands.items` |
| 5 | Projetos recentes | `RecentProjects.tsx`, `ProjectCard.tsx` | `projects` + `projects.items` |
| 6 | Experiência | `Experience.tsx` | `workExperience` + `experience.items` |
| 7 | Certificações | `Certifications.tsx`, `CertificationCard.tsx` | `certifications` + `certifications.items` |
| 8 | Princípios | `EngineeringPrinciples.tsx`, `PrincipleCard.tsx` | `engineeringPrinciples` + `principles.items` |
| 9 | Abordagem | `Approach.tsx` | `approach.cards` |
| 10 | Contato | `Footer.tsx` | `footer` + `socialMedia` |

A partir do Grid, as seções são carregadas com `next/dynamic` e mostram `SectionSkeleton` enquanto carregam.

### Detalhes por seção

- **Hero:** spotlight, grid de fundo, `TextGenerateEffect`; CTA "Ver meu trabalho".
- **Sobre:** texto + foto (`/Foto Profissional - 2.PNG`), `MovingBorder`; versão curta (`about.short`) e completa (`about.paragraphs`).
- **Grid:** 6 cards; `visibleIn` define o que aparece em cada modo (recrutador vê 3).
- **Marcas & Produtos:** card com logo, tagline, status ("Ao vivo" / "Em construção"), capa/carrossel, stack (até 5), plataformas e CTAs "Abrir site" e "Ver detalhes".
- **Projetos:** capa, título, descrição curta, até 5 ícones de stack com tooltip (`STACK_LABELS`), "Ver projeto". Ordem: `HOME_PROJECT_IDS = [1, 2, 5, 3, 4]`.
- **Experiência:** cards com cargo, empresa, período, duração em anos e meses, frase-resumo e stack (até 8 ícones, com `+N` para o restante de `iconListsDetail`). Detalhe em duas colunas: trabalhos, aprendizados, resultados e projetos relacionados à esquerda; stack agrupada (front, back, dados, mobile, infra) na sidebar. Hoje são dois cards: `cognitiva` e `ezap`.
- **Certificações:** home mostra as 3 `featured` mais recentes; página completa com busca e filtro por categoria. Período em MM/AAAA; `issuedAt: null` = "Em andamento".
- **Princípios:** home mostra os `featured` (3); página completa com os 9.
- **Abordagem:** 3 cards com `CanvasRevealEffect` no hover.
- **Contato:** CTA, botão `mailto:pilatidev1@gmail.com`, currículo, GitHub e LinkedIn.

---

## Conteúdo cadastrado

### Marcas próprias (`brandProducts`)

| ID | Nome | Site | Status | Plataformas | Stack (card) |
|----|------|------|--------|-------------|--------------|
| `freelago` | FreelaGoApp | https://freelagoapp.com.br | `building` | Web, iOS, Android | Java, Spring Boot, Next.js, Expo, PostgreSQL |
| `corenote` | CoreNote | https://corenotedesk.com.br/ | `live` | Windows | Electron, React, TypeScript, SQLite, AWS Amplify |

Assets em `public/images/brands/{id}/`. CoreNote tem capa, 2 vídeos e 17 telas; FreelaGoApp tem capa, 1 vídeo e 2 telas.

### Projetos de cliente (`projects`)

| ID | Nome | Stack (card) | Mídias | Cliente |
|----|------|--------------|--------|---------|
| 1 | B2BHotel | React, Next.js, TypeScript, Chakra UI, Git | 4 imagens | Cognitiva Brasil |
| 2 | Fotocord | React, TypeScript, NestJS, PostgreSQL, Next.js (detalhe: + Expo, Node.js, Prisma, Keycloak, Docker) | 7 imagens + 2 vídeos | Cognitiva Brasil |
| 3 | Voxa | React, Next.js, TypeScript, Chakra UI, Docker | 3 imagens + 1 vídeo | Cognitiva Brasil |
| 4 | DR Insights | Next.js, React, TypeScript, Chakra UI, Java | 4 imagens | Cognitiva Brasil |
| 5 | Mais Nítido | Sem ícones (Bubble; stack descrita no texto) | 11 imagens + 2 vídeos (`public/maisnitido/` e `public/videos/`) | Cognitiva Brasil |

**Ordem na home:** `HOME_PROJECT_IDS = [1, 2, 5, 3, 4]` (B2BHotel, Fotocord, Mais Nítido, Voxa, DR Insights). No modo Recrutador a home mostra só os IDs 1 e 2.

> **Atenção:** em `translations.ts`, `projects.items` está na ordem Voxa, Fotocord, DR Insights, B2BHotel, Mais Nítido. O mapeamento para os IDs fica em `PROJECT_TRANSLATION_ITEM_INDEX` (`data/index.ts`). Ao adicionar projeto, atualizar esse mapa.

### Experiências (`workExperience`)

| ID | Cargo | Empresa | Período | Projetos relacionados |
|----|-------|---------|---------|-----------------------|
| `cognitiva` | Full Stack Developer | Cognitiva Brasil · TechForge | 12/2023 – atual | 3, 1, 5, 4, 2 |
| `ezap` | Front-End Developer Freelancer | Ezap Comunicação Integrada para Empresas | 01/2025 – 03/2025 | — |

Ao lado do período, o card e a página de detalhe mostram a duração em anos e meses, calculada a partir de `startedAt` e `endedAt` (`endedAt: null` usa o mês atual).

### Certificações (`certifications`)

19 itens (IDs 1–19). Categorias: Frontend, Backend, Fundamentos, Liderança, Metodologias Ágeis, Idiomas, Comunicação, Banco de Dados, Inteligência Artificial, Dados.
Destaques (`featured: true`): IDs 13–17 e 19. Em andamento (`issuedAt: null`): IDs 11, 12 e 18.
Lista completa: [`docs/carreira/05-certificacoes.md`](./docs/carreira/05-certificacoes.md).

### Princípios (`engineeringPrinciples`)

9 itens; `featured` nos IDs 1, 2 e 3. Lista: [`docs/marca-pessoal/principios-de-engenharia.md`](./docs/marca-pessoal/principios-de-engenharia.md).

### Dados ainda placeholder

- `testimonials`: 5 depoimentos fictícios iguais ("Michael Johnson"). Não renderizado na home.
- `companies`: logos genéricos (Cloudinary, Appwrite, Hostinger, Stream, Docker). Não renderizado na home.
- `navItems` ainda inclui "Testimonials".

---

## Arquivos de dados

| Arquivo | Conteúdo |
|---------|----------|
| `data/index.ts` | Estrutura e metadados: `navItems`, `aboutMe`, `gridItems`, `STACK_LABELS`, `brandProducts`, `certifications`, `certificationCategories`, `projects`, `HOME_PROJECT_IDS`, `engineeringPrinciples`, `workExperience`, `socialMedia` |
| `data/translations.ts` | Todos os textos em `en` e `pt` |
| `types/*.ts` | Tipos de `Project`, `BrandProduct`, `Certification`, etc. |
| `lib/formatCertDate.ts` | Formatação de datas de certificação |
| `lib/formatExperienceDuration.ts` | Duração da experiência em anos e meses, a partir de `startedAt` e `endedAt` |
| `lib/resolveBrandCopy.ts` | Escolhe o texto de marca conforme o modo (geral vs. técnico) |

---

## Como adicionar conteúdo

### Novo projeto de cliente
1. Adicionar objeto em `projects` (`data/index.ts`) com `id`, `title`, `des`, `img`, `iconLists`, `media`, `clientName`, `clientLogo`.
2. Adicionar item em `projects.items` em **pt e en** (`title`, `des`, `fullDes`, `practicalApplication`, `impact`, `media[]` com título e descrição).
3. Atualizar `PROJECT_TRANSLATION_ITEM_INDEX` e, se for para a home, `HOME_PROJECT_IDS`.
4. Mídias em `public/{projeto}/`.
5. Criar `docs/projetos/{projeto}.md`.

### Nova marca própria
1. Adicionar em `brandProducts` (id, nome, site, status, plataformas, logos, capa, mídias, stacks, `accent`).
2. Adicionar item em `brands.items` em pt e en (com `id` igual).
3. Assets em `public/images/brands/{id}/`.
4. Criar `docs/produtos-proprios/{id}.md`.

### Nova certificação
1. Adicionar em `certifications` com próximo `id`, datas (`AAAA-MM`), categoria, skills, tópicos, aplicação, impacto e credencial.
2. Adicionar item em `certifications.items` em pt e en, **na mesma posição**.
3. Imagem em `public/images/certificates/`.
4. Atualizar `docs/carreira/05-certificacoes.md`.

### Nova experiência
1. Adicionar em `workExperience` e em `experience.items` (pt e en).
2. Atualizar `docs/carreira/02-experiencia.md` e, se o LinkedIn mudar, `docs/carreira/06-linkedin.md`.

> Stack nos cards de projeto e marca: só os **5 primeiros** ícones de `iconLists` aparecem. Na experiência, o card mostra até **8**. Para a página de detalhe use `iconListsDetail` e, na experiência, `stackGroups`.
