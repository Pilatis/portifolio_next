# Documentação de carreira — Lucas Pilati

Registro completo da trajetória profissional, projetos, produtos próprios, formação e marca pessoal.
Serve como **fonte de consulta** para atualizar o portfólio, o currículo, o LinkedIn e para preparar entrevistas.

> Fonte da verdade do site: `data/index.ts` e `data/translations.ts`.
> Esta pasta é o espelho **em linguagem humana** desse conteúdo, com contexto extra que o site não mostra.
> O LinkedIn foi conferido em 26/12/2026 e as diferenças estão em [carreira/06-linkedin.md](./carreira/06-linkedin.md).
> Última revisão: dezembro de 2026.

---

## Como a pasta está organizada

```
docs/
├── README.md                         ← você está aqui (índice)
├── carreira/
│   ├── 01-perfil.md                  ← quem sou, contatos, resumo, posicionamento
│   ├── 02-experiencia.md             ← site (Full Stack + Ezap) e o que o LinkedIn separa
│   ├── 03-formacao.md                ← técnico (QI) e graduação (Uniasselvi)
│   ├── 04-habilidades-e-idiomas.md   ← stack completa e idiomas
│   ├── 05-certificacoes.md           ← as 19 do site, mais as 2 da Rocketseat que só estão no LinkedIn
│   └── 06-linkedin.md                ← perfil público e diferenças em relação ao site
├── projetos/                         ← cases de cliente (Cognitiva Brasil e freelance)
│   ├── README.md
│   ├── b2bhotel.md
│   ├── fotocord.md
│   ├── voxa.md
│   ├── dr-insights.md
│   └── mais-nitido.md                ← freelance direto; no site entra na experiência Full Stack
├── produtos-proprios/                ← marcas que eu crio e mantenho
│   ├── README.md
│   ├── freelagoapp.md
│   └── corenote.md
└── marca-pessoal/
    ├── posicionamento.md             ← promessa, tom, frases-âncora, diferenciais
    ├── principios-de-engenharia.md   ← os 9 princípios
    └── abordagem.md                  ← processo de trabalho em 3 fases
```

Na raiz do repositório:

| Arquivo | Para que serve |
|---------|----------------|
| `README.md` | Visão técnica do site e como rodar |
| `CONTEXTO-CONTEUDO-PORTFOLIO.md` | Guia editorial: como escrever e revisar textos do portfólio |
| `DOCUMENTACAO-PORTFOLIO.md` | Estrutura do site: seções, rotas, dados e como adicionar conteúdo |

---

## Linha do tempo resumida

| Período | Marco |
|---------|-------|
| 03/2023 | Início do Técnico em Informática para Internet (QI Escola Técnica) |
| 11/2023 – 02/2024 | Cursos de React e Next.js (Udemy). No LinkedIn a emissão aparece como 02/2026 |
| **12/2023** | **Entrada na Cognitiva Brasil.** No site: Full Stack desde então. No LinkedIn: Front-end até 01/2026 |
| 12/2023 – 07/2024 | DR Insights (datas do LinkedIn) |
| 06/2024 – 08/2025 | Voxa (datas do LinkedIn) |
| 09/2024 | NLW Pocket Javascript (Rocketseat), só no LinkedIn |
| 10/2024 | Conclusão do Técnico em Informática para Internet |
| 12/2024 – 03/2025 | Certificação JavaScript (freeCodeCamp, 300h). No LinkedIn a emissão aparece como 02/2026 |
| 01/2025 – 03/2025 | Front-end na Ezap |
| 03/2025 – 05/2025 | React Native (IFSUL) |
| 05/2025 – 03/2026 | B2BHotel (datas do LinkedIn) |
| 06/2025 | Início de Engenharia de Software (Uniasselvi). LinkedIn: 2025 – 2029 |
| 07/2025 | NLW Agents – Avançado (Rocketseat), só no LinkedIn |
| 10/2025 – 01/2026 | Computação: Fundamentos (IFSUL), Liderança e Scrum (Uniasselvi) |
| **01/2026** | **LinkedIn passa o cargo na Cognitiva para Full Stack Developer** |
| 02/2026 – 04/2026 | Inglês A2, Banco de Dados e Node.js (IFRS) |
| 25/02/2026 – 15/05/2026 | **Fotocord**, primeiro período (pagamentos, Keycloak, checkout, backoffice) |
| 05/2026 – atual | **Mais Nítido** (freelance). No LinkedIn o projeto não usa esse nome |
| 04/11/2026 – atual | **Fotocord**, segundo período (diagramação, analytics, álbuns compartilhados) |
| 04/2026 | Início de IA I e IA II (IFTM) |
| 05/2026 | Google Cloud: GenAI e MLOps (3 badges) |
| 11/2026 | OpenAI Academy (3 trilhas) e início do Java Completo (Udemy) |
| Atual | CoreNote publicado (v0.3.0) e FreelaGoApp em construção |

> As datas de B2BHotel, Voxa, DR Insights e do início do Mais Nítido vêm do LinkedIn. O site ainda não mostra datas de projeto.
> Fotocord, FreelaGoApp e CoreNote não estão no LinkedIn.

---

## Pendências conhecidas

- **Currículo PDF:** a descrição do trabalho de onboarding/vistorias veiculares aparece embaixo da Cognitiva, mas pertence à **Ezap**. Corrigir o PDF.
- **Cargo na Cognitiva:** o site mostra Full Stack desde 12/2023; o LinkedIn separa Front-end (até 01/2026) e Full Stack (desde 01/2026). Decidir se o site deve espelhar essa divisão.
- **Nível de inglês:** o currículo diz "Intermediário", a certificação é A2 (CEFR) e o LinkedIn diz "proficiência profissional". Alinhar a forma de comunicar.
- **Nível de espanhol:** os docs dizem "Intermediário"; o LinkedIn diz "proficiência limitada".
- **Depoimentos:** `testimonials` em `data/index.ts` ainda é placeholder ("Michael Johnson"). Não está renderizado na home, mas o item "Depoimentos" segue no menu.
- **Certificações:** o site tem 19 e não inclui as duas NLW da Rocketseat. O LinkedIn lista 10 e não mostra IFRS, IFTM, Google Cloud, OpenAI Academy nem Java Completo.
- **Ezap:** o LinkedIn cita Next.js, Radix UI e Intro.js; o site fala só em React.js, TypeScript, Tailwind e Git.
- **Mais Nítido no site:** card com 11 telas fictícias, listado na experiência de Full Stack. Falta autorização dos clientes para citar a comunidade real e números de uso.
- **Fotocord no site:** texto atualizado em 21/12/2026; faltam telas novas e decidir sobre a tela de assinatura (ver seção 10 de [projetos/fotocord.md](./projetos/fotocord.md)). Fotocord ainda não está no LinkedIn.
- **Produtos próprios:** FreelaGoApp e CoreNote não estão no LinkedIn.
- **Django:** aparece na headline do LinkedIn e não há projeto documentado com Django.
