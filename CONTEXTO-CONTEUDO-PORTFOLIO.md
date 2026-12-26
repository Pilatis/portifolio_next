# Contexto de conteúdo — Portfólio Lucas Pilati

Guia **editorial e de posicionamento**: como escrever, revisar ou gerar textos alinhados ao portfólio.
Não trata de implementação (ver `DOCUMENTACAO-PORTFOLIO.md`) nem do conteúdo detalhado de carreira (ver [`docs/`](./docs/README.md)).

> Última revisão: dezembro de 2026.

---

## 1. Quem é o portfólio

| Dimensão | Conteúdo |
|----------|----------|
| **Nome** | Lucas Pilati (Lucas Pilati do Nascimento) |
| **Papel** | Desenvolvedor Full Stack |
| **Base** | Canoas – RS, Brasil |
| **Experiência** | ~3 anos (Cognitiva Brasil · TechForge desde 12/2023) |
| **Promessa central** | Transformar ideias em experiências digitais **escaláveis**, limpas e com valor real para usuários e negócios |
| **Tom** | Profissional, claro, objetivo; fala de **produto, impacto e responsabilidade**, não só de ferramentas |
| **Idiomas do site** | Português (principal) e Inglês (espelho completo) |

O portfólio não se vende como "só front" nem "só back": o fio é **entregar produto digital completo**, com ênfase em UX, jornadas complexas, integrações críticas (pagamentos, APIs bancárias, autenticação, multi-perfil) e colaboração com produto, design e engenharia.

Mais detalhes: [`docs/carreira/01-perfil.md`](./docs/carreira/01-perfil.md) · [`docs/marca-pessoal/posicionamento.md`](./docs/marca-pessoal/posicionamento.md)

---

## 2. Públicos e modos de leitura

| Modo | Intenção |
|------|----------|
| **Recrutador** | Visão enxuta: menos cards no grid, menos princípios, projetos em destaque, textos de marca para público geral |
| **Técnico** | Visão completa: badges de cliente, mais princípios e cards, textos técnicos das marcas (`desTechnical`, `fullDesTechnical`) |

Nos dois modos a **mensagem** é a mesma: profissional que entrega, colabora e assume partes críticas do produto.

---

## 3. Jornada da home

```
Hero → Sobre → Grid (diferenciais) → Marcas & Produtos → Projetos
→ Experiência → Certificações → Princípios de engenharia → Abordagem → Contato
```

| Seção | Função editorial |
|-------|------------------|
| **Hero** | Impacto + clareza: "Transformando ideias em experiências digitais escaláveis" + CTA "Ver meu trabalho" |
| **Sobre** | Humanizar (foto) e reforçar full stack com foco em qualidade |
| **Grid** | Como eu trabalho (6 diferenciais), não lista projetos |
| **Marcas & Produtos** | Produtos **próprios** (FreelaGoApp, CoreNote): mostra iniciativa e ownership total |
| **Projetos** | "Uma pequena seleção de projetos recentes": 4 cases da Cognitiva + Mais Nítido (freelance) |
| **Experiência** | Duas experiências: Desenvolvedor Full Stack (Cognitiva/TechForge, com o Mais Nítido entre os projetos) e Front-End freelancer (Ezap). Período com duração em anos e meses |
| **Certificações** | Formação contínua; home mostra as 3 destaques mais recentes |
| **Princípios** | Decisões de engenharia, não buzzwords; home mostra 3 |
| **Abordagem** | Processo em 3 fases: planejar, construir colaborando, entregar e evoluir |
| **Contato** | "Pronto para construir algo **significativo** juntos?" |

---

## 4. Modelo editorial dos cases de cliente

| Camada | Onde aparece | Função |
|--------|--------------|--------|
| **Título** | Card + detalhe | Produto + posicionamento em uma linha |
| **Descrição curta (`des`)** | Card | O que é o produto em 1–2 frases |
| **Descrição longa (`fullDes`)** | Detalhe | Contexto → produto → minha responsabilidade → colaboração → desafios |
| **Aplicação prática** | Detalhe | O que eu **fiz** de concreto |
| **Impacto** | Detalhe | O que isso **mudou** no produto, usuário ou negócio |
| **Mídias + legendas** | Carrossel | Prova visual; cada slide com título + o que a tela mostra |
| **Associado a** | Detalhe | Cognitiva Brasil nos 4 cases da empresa; "Mais Nítido (freelance)" no case de mentoria |
| **Aviso de homologação** | Só no detalhe | Transparência sobre telas de teste e dados fictícios |

### 4.1 Padrão do texto longo

1. **Abre com o papel** ("Atuei como…", "Minha principal responsabilidade foi…").
2. **Explica o produto** (para quem serve, o que resolve).
3. **Diferenciais do produto** (não só da stack).
4. **Contribuição pessoal** (ownership de área crítica).
5. **Colaboração** (produto, UX, engenharia).
6. **Fecha com desafios reais** (jornadas longas, multi-perfil, pagamentos, estados assíncronos).

Evitar lista seca de tecnologias como narrativa. Privilegiar **responsabilidade, fluxo do usuário, criticidade e resultado**.

### 4.2 Aviso de homologação

- Título: "Homologação e demonstração".
- Corpo: mídias de homologação/teste, não produção; nomes, números e fluxos fictícios ou anonimizados.
- Termo com tooltip: **homologação** (*staging* em EN).
- Não usar travessão (—) nesse aviso.
- Não repetir o aviso na home nem em `/projects`.

### 4.3 Ordem canônica dos projetos

| Ordem na home | ID | Produto | Papel | Detalhes |
|---------------|----|---------|-------|----------|
| 1º | 1 | B2BHotel | Front-End → Full Stack | [`docs/projetos/b2bhotel.md`](./docs/projetos/b2bhotel.md) |
| 2º | 2 | Fotocord | Full Stack, dono dos pagamentos | [`docs/projetos/fotocord.md`](./docs/projetos/fotocord.md) |
| 3º | 5 | Mais Nítido | Responsável técnico freelancer | [`docs/projetos/mais-nitido.md`](./docs/projetos/mais-nitido.md) |
| 4º | 3 | Voxa | Front-End | [`docs/projetos/voxa.md`](./docs/projetos/voxa.md) |
| 5º | 4 | DR Insights | Front-End | [`docs/projetos/dr-insights.md`](./docs/projetos/dr-insights.md) |

Na home, a ordem é B2BHotel → Fotocord → Mais Nítido → Voxa → DR Insights. No modo Recrutador a home mostra só B2BHotel e Fotocord.

---

## 5. Modelo editorial das marcas próprias

Cada marca tem:

| Campo | Função |
|-------|--------|
| `tagline` | Frase curta de marca ("Freela e empresa. Um só app.") |
| `des` / `fullDes` | Texto para público geral: problema → solução → como funciona |
| `desTechnical` / `fullDesTechnical` | Texto do modo técnico: arquitetura, stack, decisões e estado atual |
| `pillars` | 6 pilares do produto (título + uma linha) |
| `status` | "Ao vivo" ou "Em construção" (ser honesto) |
| `media` | Capa + telas com legenda |

Regras:
- **FreelaGoApp vem primeiro** (marca principal).
- Falar como **dono do produto** ("eu crio e mantenho"), não como prestador.
- Deixar claro o que já funciona e o que é próximo passo.

Detalhes: [`docs/produtos-proprios/`](./docs/produtos-proprios/README.md)

---

## 6. Modelo editorial da experiência

Cada experiência tem: cargo, empresa, período, `desc` (uma frase), `summary`, `works` (trabalhos com título + descrição), `learned` (o que aprendi), `outcomes` (resultados), stack e projetos relacionados.

- Resultados em primeira pessoa e com verbo de ação ("Contribuí", "Reduzi", "Melhorei").
- Usar números quando houver (ex.: SaaS com **60 mil usuários**).
- Em trabalhos para clientes diretos (ex.: Mais Nítido), não citar nomes de pessoas, comunidades atendidas nem números de uso sem autorização; preferir "centenas de vínculos" a números exatos.

Detalhes: [`docs/carreira/02-experiencia.md`](./docs/carreira/02-experiencia.md). O que o LinkedIn mostra, e onde ele diverge do site, está em [`docs/carreira/06-linkedin.md`](./docs/carreira/06-linkedin.md).

---

## 7. Modelo editorial das certificações

Cada certificação: **o que é → aplicação prática → impacto**, mais tópicos, competências, carga horária e credencial (quando houver).
Em andamento: `issuedAt: null`, exibido como "Em andamento".

Detalhes: [`docs/carreira/05-certificacoes.md`](./docs/carreira/05-certificacoes.md)

---

## 8. Regras gerais de texto

1. **Produto primeiro, ferramenta depois.**
2. **Eu + time:** ownership claro sem apagar a colaboração.
3. **Problema → ação → efeito.**
4. **Prova visual com legenda.**
5. **Honestidade:** aviso de homologação, dados anonimizados, status real das marcas.
6. **Bilíngue espelhado:** PT e EN com a mesma estrutura e o mesmo sentido.
7. **Seleção, não catálogo:** "pequena seleção"; princípios e certificações com "ver mais".
8. **Princípios > buzzwords.**
9. **CTA final emocional e profissional.**

---

## 9. Frases-âncora

- "Transformando ideias em experiências digitais escaláveis."
- Experiências "limpas, acessíveis e de alta qualidade".
- Projetos que "geram valor real para usuários e negócios".
- "Pronto para construir algo significativo juntos?"

---

## 10. Como usar este documento

- **Novo case de cliente:** seguir a seção 4 e criar o arquivo em `docs/projetos/`.
- **Nova marca:** seguir a seção 5 e criar o arquivo em `docs/produtos-proprios/`.
- **Revisar texto:** checar se produto → contribuição → impacto estão claros.
- **Brief para IA:** anexar este arquivo + o arquivo do tema em `docs/`.
- **Sempre** manter PT/EN alinhados e atualizar `docs/` junto com `data/`.
