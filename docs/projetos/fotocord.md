# Fotocord

**App de criação e impressão de fotolivros, com checkout integrado**

| Campo | Valor |
|-------|-------|
| **Cliente** | Cognitiva Brasil |
| **Tipo** | App mobile (iOS e Android) + API + backoffice web + serviço de processamento de imagem |
| **Meu papel** | Desenvolvedor Full Stack (React Native, NestJS, Next.js e Python) |
| **Períodos** | 25/02/2026 a 15/05/2026 e 04/11/2026 até hoje |
| **Versão do app** | 1.0.6 |
| **Publicação nas lojas** | Não confirmada (há configuração de envio à App Store, mas o código não prova que está público) |
| **LinkedIn** | Não está na seção de projetos (conferido em 26/12/2026) |

> Levantamento feito em 21/12/2026 a partir da branch `dev` dos 4 repositórios (último commit em 18/12/2026), com autoria por `git log` e `git blame`.

---

## Em uma frase

> Desenvolvedor full stack no Fotocord, app de fotolivros impressos: pagamentos, autenticação, checkout mobile e algoritmo de diagramação.

## Parágrafo de apresentação

> O Fotocord permite criar um fotolivro no celular e recebê-lo impresso em casa. Atuei em toda a stack (React Native, NestJS, Next.js e Python). Integrei PIX, boleto, cartão e assinaturas, implementei a autenticação com Keycloak e a criptografia de documentos, construí o checkout do app e a base do backoffice. Também ampliei o algoritmo de diagramação: em um álbum de teste de 250 fotos, o livro passou de 100 para 72 páginas, com corte médio de 2,3% para 0,3%.

---

## 1. O produto

O cliente escolhe as fotos no celular, o sistema diagrama o álbum, ele revisa a prévia, paga e recebe o livro impresso em casa.

1. **Seleção:** cada foto é identificada por hash SHA-256; o app só envia o que ainda não está no servidor.
2. **Diagramação:** um serviço em Python distribui as fotos nas páginas, escolhendo o grid conforme a proporção de cada uma.
3. **Prévia e capa:** geradas de forma assíncrona, com aviso por push.
4. **Checkout:** frete dos Correios, cupom e pagamento por PIX, boleto ou cartão.
5. **Produção:** pagamento aprovado dispara a geração dos arquivos finais para a gráfica.
6. **Expedição:** o backoffice baixa o pacote de arquivos, emite nota e etiqueta e acompanha até a entrega.

---

## 2. Arquitetura

```
App (React Native) ──┐
                     ├──> API NestJS ──> PostgreSQL
Backoffice (Next.js)─┘       │  │
                             │  └──> Banco parceiro (pagamentos), Correios, ERP fiscal, e-mail, Expo Push
                 Keycloak <──┤
                             └──> FastAPI ──> Redis ──> Celery (worker + agendador)
                                                           └──> Armazenamento de imagens (Cloudinary / S3)
```

| Parte | Tecnologias | Tamanho aproximado |
|-------|-------------|--------------------|
| App do cliente | React Native 0.81, Expo 54, React 19, TypeScript, Zustand, styled-components, Reanimated, Firebase Analytics, Sentry | 42 mil linhas |
| API central | NestJS 11, Prisma 7, PostgreSQL 15, Node 22, Keycloak, Jest | 38 mil linhas · 26 módulos · 172 rotas · 41 modelos · 58 migrations |
| Processamento de imagem | Python 3.11, FastAPI, Celery, Redis, Pillow, pyvips, OpenCV | 12 mil linhas (com testes) |
| Backoffice | Next.js 16, React 19, Chakra UI 3, Tailwind 4, Formik | 13 mil linhas |

- **Total:** cerca de 104 mil linhas (sem o cliente Prisma gerado).
- **Testes:** 87 arquivos de spec no backend e 163 funções de teste no Python. App e backoffice sem testes.
- **Entrega:** GitLab CI roda testes e faz deploy da `dev` para homologação em EC2 com Docker Compose; builds do app pelo EAS.

---

## 3. Minha participação

### Commits na branch `dev` (sem merges)

| Repositório | Meus commits | Total do repositório |
|-------------|--------------|----------------------|
| App | 58 | 513 |
| API | 42 | 255 |
| Backoffice | 15 | 84 |
| Processamento de imagem | 5 | 102 |
| **Soma** | **120** | **954** |

### Quanto do código atual é meu (`git blame`)

O número de commits diz pouco sozinho; o que mostra melhor a contribuição é quanto do código atual ainda é de minha autoria:

| Área | Linhas atuais minhas |
|------|----------------------|
| Assinaturas (serviço principal) | 98% |
| Analytics do app | 98% |
| Grids novos da diagramação | 100% |
| Cupons (serviço da API) | 94% |
| Telas de PIX e boleto | 80% e 81% |
| Notificações (módulo da API) | 77% |
| Usuários (serviço principal) | 72% |
| Pagamentos (controllers, mappers e serviços) | 66% |

### 3.1 Pagamentos (destaque principal)

- **O que fiz:** integração de cartão, PIX, boleto e assinatura recorrente, da API até as telas do app. São duas APIs do banco parceiro, com credenciais e autenticação separadas.
- **Desafio:** o banco devolve respostas cifradas em AES-128-CBC. Escrevi a camada de decifragem, a tokenização de cartão, o cache de clientes e a primeira versão do webhook.
- **Também meu:** emissão de nota fiscal pelo banco, expiração de cobrança e boa parte da regra de cupom dentro do pagamento.

### 3.2 Identidade e proteção de dados

- Autenticação e papéis de usuário com **Keycloak**.
- **CPF/CNPJ cifrado no PostgreSQL** com `pgcrypto` (AES-256), com hash para busca e exibição mascarada. A coluna em texto puro foi removida por migration.
- Verificação de e-mail por código e recuperação de senha, na API e no app.

### 3.3 Checkout e área do cliente no app

- Resumo do pedido, endereço, escolha de pagamento, telas de PIX, boleto e cartão, tratamento de erro de cobrança.
- Pedidos, detalhe do pedido, "Meu plano", central de notificações e push.

### 3.4 Base do backoffice

- Estrutura inicial em Next.js: login, proteção de rotas, sessão, tema e listagem de pedidos.
- Módulo de cupons completo e, em novembro de 2026, seleção de benefícios nos planos.

### 3.5 Algoritmo de diagramação (melhor caso com números)

- **Problema:** faltavam grids para várias combinações de proporção, e fotos eram cortadas para caber.
- **Solução:** medi onde os cortes aconteciam, criei um mini motor de layout por linhas e colunas e adicionei **53 grids**. Parte deles saiu de um script que mapeia os cortes restantes.

**Álbum de teste com 250 fotos:**

| Métrica | Antes | Depois |
|---------|-------|--------|
| Páginas | 100 | 72 (−28%) |
| Corte médio | 2,3% | 0,3% |
| Fotos com corte acima de 10% | 20 | 1 |

**Simulação com 80 álbuns** (anotações pessoais de novembro de 2026):
- Fotos com corte acima de 10%: de 298 para 20.
- Total de páginas: de 2.964 para 2.696.

> São resultados de simulação, não medições com clientes reais.

### 3.6 Analytics do funil

- GA4 via Firebase, com eventos do início do álbum até a compra.
- **Desafio:** PIX e boleto são pagos fora do app. Criei uma fila local que registra cada compra uma única vez, mesmo com o app fechado durante o pagamento.
- A chegada dos eventos ao GA foi confirmada em 05/11/2026. Os eventos mais detalhados entraram depois e ainda não têm registro de teste em aparelho.

### 3.7 Entregas recentes (novembro e dezembro de 2026)

- Ordem cronológica das fotos em álbuns compartilhados, com a data de captura guardada no banco.
- Modos de visualização e edição na seleção de fotos do álbum compartilhado.
- Troca entre homologação e produção dentro do app.
- Carrossel de tutorial, confirmação de qualidade antes do checkout e correções de layout com teclado e tela deitada.

---

## 4. O que é da equipe (contexto, não entrega minha)

Pode aparecer como contexto do sistema, mas **não** como trabalho meu:

- Exportação final com lease e fencing, endurecimento do webhook, conciliação de PIX, migração de Cloudinary para S3, notas fiscais pelo ERP, guias de imposto, etiquetas dos Correios e exclusão de conta.
- Infraestrutura, CI/CD, deploy e publicação de versões.
- "Álbum Vivo" (vídeos ligados às fotos impressas), em grande parte ainda fora da `dev`.
- Base do aplicativo, iniciada em fevereiro de 2025, antes da minha entrada.

---

## 5. Estado atual do produto

- App na versão **1.0.6**; publicação nas lojas não confirmada.
- **Assinaturas** desligadas no app (API e backoffice mantêm o recurso).
- **Álbuns compartilhados** desligados em produção; só aparecem no modo de desenvolvimento.
- **S3:** código já na `dev`, mas o provedor padrão no exemplo de configuração ainda é o Cloudinary.
- **Emissão fiscal** desligada por padrão.

---

## 6. Itens para currículo

- Integrei PIX, boleto, cartão e assinaturas recorrentes em NestJS, incluindo respostas criptografadas, tokenização e webhooks.
- Implementei autenticação com Keycloak, verificação por código e criptografia de CPF/CNPJ no PostgreSQL.
- Desenvolvi o checkout em React Native, do resumo do pedido à confirmação do pagamento.
- Criei 53 layouts de página em Python; em um álbum de teste de 250 fotos, as páginas caíram 28% e as fotos com corte relevante foram de 20 para 1.
- Implementei a medição do funil de compra com GA4, com proteção contra contagem duplicada.
- Estruturei o backoffice em Next.js, com controle de acesso, pedidos e cupons.

## 7. Como contar em entrevista

> "No Fotocord eu atuei nas quatro partes do sistema. O principal foi pagamentos: integrei PIX, boleto, cartão e assinatura com um banco que devolve respostas cifradas, então escrevi a decifragem, a tokenização e o webhook. Também fiz a autenticação com Keycloak, criptografei CPF/CNPJ no banco e construí o checkout do app. O caso com mais números é a diagramação: criei 53 grids novos e, num álbum de teste de 250 fotos, o livro caiu de 100 para 72 páginas e as fotos muito cortadas foram de 20 para 1."

---

## 8. Cuidados antes de publicar

- **Autorização:** o código é privado. Confirmar com a empresa se posso citar o nome do produto, mostrar telas e publicar números.
- **Não divulgar:** código-fonte, endereços internos e de homologação, nome do banco parceiro sem autorização, dados de clientes ou arquivos `.env`.
- **Telas:** usar conta e fotos fictícias.
- **Não afirmar:** número de usuários, vendas, receita ou ganho em produção. Nada disso existe nos repositórios.

## 9. O que ainda falta completar

- Cargo formal, tipo de vínculo e tamanho da equipe no período.
- Se o app está público nas lojas, e os links.
- Números reais de uso ou vendas que a empresa autorize.
- Capturas de tela ou vídeo curto do fluxo atual.

---

## 10. Texto publicado no site

Reescrito em 21/12/2026 (PT e EN) com base neste levantamento, na versão segura:

- Banco parceiro **sem nome** (antes citava "K8 Fintech").
- Sem afirmar "em produção".
- Sem citar o provedor de e-mail antigo (Resend).
- Inclui as quatro partes do sistema, criptografia de CPF/CNPJ, backoffice, analytics e diagramação com números, marcados como simulação.
- Stack do card: React, TypeScript, NestJS, PostgreSQL, Next.js. Detalhe: + Expo, Node.js, Prisma, Keycloak, Docker.

**Ainda pendente no site:**
- A tela "Gestão de Assinatura" segue no carrossel, mas o recurso está desligado no app hoje.
- Não há ícone de Python no site para a stack do serviço de diagramação.
- Faltam telas novas (diagramação, prévia, backoffice) com conta e fotos fictícias.
