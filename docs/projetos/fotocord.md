# Fotocord

**Aplicativo de Criação de Fotolivros com Checkout Integrado**

| Campo | Valor |
|-------|-------|
| **Cliente** | Cognitiva Brasil |
| **Tipo** | App mobile (iOS e Android) + backend |
| **Meu papel** | Full Stack — **responsável pelo sistema de pagamentos** |
| **Status** | Em produção |

## Em uma frase

App mobile para criar fotolivros personalizados: o usuário monta o álbum, paga pelo app e recebe o produto físico em casa.

## O produto

Jornada completa: cadastro → verificação de e-mail → criação do álbum → pedido → pagamento → assinatura → notificações.

## Minha atuação

### 1. Sistema de pagamentos (responsabilidade principal)
- Integração do backend com o gateway financeiro **K8 Fintech**.
- Estruturação de todo o fluxo de checkout.
- Métodos: **PIX**, **boleto híbrido**, **cartão de crédito** (com tokenização e cartões salvos) e **assinaturas recorrentes**.
- Controle de estados: pendente, aprovado, erro, expirado.
- **Webhooks** para sincronizar com o gateway.
- **Idempotência** para evitar cobrança duplicada.
- Ligação entre pagamentos e pedidos, garantindo consistência entre transação e fluxo de compra.

### 2. Autenticação
- Cadastro, login e segurança com **Keycloak**.

### 3. Comunicação
- E-mails transacionais com **Resend** (confirmação de conta, recuperação de senha).
- Notificações push com **Expo Notifications**.

## Desafios

- Checkout robusto com vários métodos de pagamento.
- Integração com serviços externos.
- Estados assíncronos (webhooks chegando fora de ordem, expiração, falhas).
- Experiência fluida em todas as etapas da jornada.

## Aplicação prática

Sistema de pagamentos completo em produção: integração com gateway, múltiplos métodos de pagamento, webhooks para atualização de estados e conexão direta com o fluxo de pedidos.

## Impacto

Atuação numa das áreas mais críticas do produto, garantindo que o fluxo de compra funcionasse de ponta a ponta. Contribuiu diretamente para a confiabilidade do sistema, a experiência do usuário e a viabilidade operacional do app.

## Stack

React Native · Expo · TypeScript · NestJS · Node.js · PostgreSQL · Prisma · Docker · Keycloak · Resend · Expo Notifications · K8 Fintech

## Telas no portfólio

1. **Fluxo de cadastro** (vídeo) — criação de conta e validação inicial.
2. **Verificação de e-mail** — código enviado por e-mail.
3. **Central de notificações** — conta criada, pagamento realizado, álbum criado.
4. **Gestão de assinatura** — assinatura ativa e pagamentos recorrentes.
5. **Cartões salvos** — reutilização segura de métodos de pagamento.
6. **Cadastro de cartão** — dados do cartão com validação e tokenização.
7. **Pagamento via PIX** — QR Code e instruções.
8. **Fluxo completo de checkout** (vídeo, mockado) — escolha do método, resumo e estados (aguardando, sucesso, erro, expirado) para PIX e boleto.

## Como contar em entrevista

> "No Fotocord eu fui o dono do sistema de pagamentos. Integrei o backend NestJS com o gateway, implementei PIX, boleto, cartão e assinatura, e tratei os estados com webhooks e idempotência para não cobrar duas vezes. Também fiz a autenticação com Keycloak e os e-mails e pushes."
