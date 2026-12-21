# FreelaGoApp

**Freela e empresa. Um só app.**

| Campo | Valor |
|-------|-------|
| **Tipo** | Marketplace de freelancers operacionais |
| **Status** | Em construção |
| **Plataformas** | Web, iOS, Android |
| **Site** | https://freelagoapp.com.br |
| **Papel** | Fundador e desenvolvedor full stack |

## Em uma frase

Conecta empresas a freelancers para turnos e operações pontuais, com pagamento antecipado, regras claras e confiança no dia do serviço.

## Como funciona (visão do usuário)

1. A empresa **paga para publicar** a vaga.
2. O profissional **se candidata** ou **aceita um convite**.
3. No local, os dois **confirmam presença** com códigos de check-in e check-out.
4. Depois do trabalho, o valor fica **protegido por um período curto** antes do saque.
5. Se algo sai do previsto, há um **canal de ocorrências** e uma operação humana acompanhando.

A taxa da plataforma fica com quem contrata: o profissional recebe **100% do valor anunciado**.

## Pilares do produto

| Pilar | Descrição |
|-------|-----------|
| Pague para publicar | Empresa paga na publicação; profissional recebe 100% do valor. |
| Match e convites | Candidatura, vagas salvas ou convites com regras claras de expiração. |
| Presença no local | Códigos de check-in/out, regras de atraso e ocorrências. |
| Confiança e KYC | Revisão de documentos, perfis verificados e suporte humano no backoffice. |
| Carteira e PIX | Retenção temporária, saldo disponível e saque PIX. |
| Web + apps nativas | Mesmos fluxos no Next.js e no Expo para candidato e empresa. |

## Visão técnica

- **API:** Java + Spring Boot 3
- **Web:** Next.js 15 atuando como BFF (backend for frontend)
- **Mobile:** Expo / React Native
- **Autenticação:** Keycloak (OIDC/JWT)
- **Tempo real:** STOMP (chat e atualizações)
- **Pagamentos:** Asaas (PSP)
- **Deploy:** Render
- **Banco:** PostgreSQL
- **Outros:** Docker, Git

**Decisões importantes:**
- A FreelaGo **não atua como banco**: orquestra estados enquanto o dinheiro passa pelo PSP.
- Onboarding com **KYC** para candidatos.
- **Backoffice** para revisão, moderação, ocorrências e conciliação financeira.

## Onde o projeto está

- **Pronto:** o núcleo contratação → presença → pagamento roda de ponta a ponta.
- **Próximos passos:** faturamento completo para empresas e go-live pleno dos pagamentos em produção.

## Como contar em entrevista

> "O FreelaGo é meu produto principal: um marketplace que liga empresas a freelancers para turnos. Fiz API em Spring Boot, web em Next.js e app em Expo, com Keycloak, chat em tempo real e pagamentos pelo Asaas. O ciclo de contratar, confirmar presença e pagar já funciona de ponta a ponta."
