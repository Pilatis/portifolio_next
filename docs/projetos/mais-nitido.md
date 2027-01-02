# Mais Nítido

**Plataforma SaaS de mentoria profissional para comunidades e empresas**

| Campo | Valor |
|-------|-------|
| **Cliente** | Cognitiva Brasil (mesmo destinatário dos demais cases da empresa) |
| **Tipo** | SaaS web em Bubble (no-code/low-code) |
| **Meu papel** | **Responsável técnico** pela plataforma, no trabalho da Cognitiva Brasil |
| **Período** | LinkedIn: 05/2026 – atual. Entregas mais intensas de outubro a dezembro de 2026 |
| **No LinkedIn** | Projeto "Plataforma B2B de Mentorias e Comunidades \| Bubble", sem o nome Mais Nítido e sem card de experiência |
| **Status** | Em produção, com uma comunidade principal ativa |
| **Copiloto** | Claude, conectado ao Bubble via MCP |

> Fonte: documento de contexto do projeto atualizado em 21/12/2026.
> Esta versão é pública: não traz nomes dos clientes, nome da comunidade, ID do app, domínio, códigos de acesso nem números de uso. A versão completa fica fora do repositório.

---

## Em uma frase

> Desenvolvimento e evolução de uma plataforma de mentoria corporativa em Bubble, com pagamentos (Asaas), videochamadas e transcrição (Whereby), agenda (Google Calendar) e analytics para RH.

## O produto

Conecta **mentorados** (pessoas que buscam desenvolvimento) a **mentores** dentro de **comunidades** (empresas, órgãos, coletivos). A plataforma cuida da busca, do agendamento, da videochamada, da avaliação e do pagamento da sessão, e dá ao RH e à administração indicadores sobre o uso e as demandas da comunidade.

**Dois contextos:**
1. **Experiência individual:** mentor e mentorado montam perfis, se encontram (busca ou Match Inteligente), agendam, fazem a chamada e se avaliam.
2. **Gestão:** RH (de uma comunidade) e Admin (global) administram usuários, mentores, créditos, avaliações, chamadas, pagamentos e indicadores.

**Perfis:** Mentor, Mentorado, RH (sempre de uma única comunidade) e Admin (único papel global).

---

## Meu papel

Sou o responsável técnico pela plataforma:

- Auditoria da estrutura existente, arquitetura e implementação.
- Migração de dados em produção.
- Segurança e privacidade.
- Documentação técnica.
- **Relatório semanal** para os clientes, em linguagem não técnica.
- **Reunião semanal** com roteiro, prints e protótipos clicáveis.
- Deploy de Test para Live, sempre com aprovação dos clientes.

---

## Tamanho do sistema (ambiente de teste, 21/12/2026)

| Item | Quantidade |
|------|------------|
| Páginas web | 11 (o app é quase todo numa única página) |
| Elementos reutilizáveis | 24 |
| Backend workflows | 77 |
| Tipos de dados | 42 |
| Option sets | 22 |
| Plugins | 35 |

## Integrações

| Integração | Uso | Status (dez/2026) |
|------------|-----|-------------------|
| Asaas | Cartão e PIX para compra de créditos; webhook de confirmação | Em produção |
| Whereby | Salas de vídeo, presença/no-show, lembretes, transcrição | Em produção; transcrição em teste |
| Google Calendar | OAuth para refletir mentorias na agenda e validar disponibilidade | Corrigido; aguardando verificação do Google |
| SendGrid | E-mails transacionais | Em produção |
| Microsoft Clarity | Análise de comportamento | Em produção |
| Gemini (Google AI Studio) | Match com IA: texto livre → taxonomia → ranking de mentores | Em preparação |
| WhatsApp Cloud API | Lembretes de mentoria | Aguardando verificação da empresa na Meta |

---

## Principais entregas (outubro a dezembro de 2026)

1. **Avaliação bidirecional:** o mentor passou a avaliar o mentorado (além do inverso), com regras de visibilidade e nota fixa após o envio.
2. **Correção estrutural de perfis duplicados:** mentores apareciam sem trajetória, interesses e personalidade. Em vez de migrar dados à mão, criei uma leitura com fallback para o perfil principal em todas as telas e na exportação.
3. **Segurança e privacidade:** privacy rules em cartões, pagamentos e vínculos; remoção de dados reais de cartão expostos na configuração de API; webhook de pagamento que só credita se o valor pago cobrir o preço calculado no servidor e se ainda não tiver sido creditado; exportação de convidados sem CPF, endereço e tokens.
4. **Mentorias coletivas:** convites por e-mail e link (expiram em 48h ou no início da sessão), até 10 convidados, entrada na sala, presença, lembretes, avaliação de todos os participantes e média do grupo contando como uma sessão.
5. **Crédito por sessão:** cada mentor define o valor da mentoria por comunidade; pop-up obrigatório; mentor com valor zero some da busca; Admin edita valores; colunas de crédito/R$ nas listas do RH e do Admin.
6. **Taxonomia por comunidade:** cada comunidade pode ter seus próprios conhecimentos. Migração automatizada (backup das escolhas antigas, limpeza, 5 famílias e 37 conhecimentos novos, pop-up obrigatório de atualização) **rodada em produção em centenas de vínculos, sem falhas**.
7. **Novo fluxo de resgate do mentor:** solicitação por sessão, status (pagamento solicitado → NF enviada → mentoria paga), prazo de duas semanas, notificações ao Admin e RH, filtro por comunidade, recusa com motivo e migração dos pedidos antigos.
8. **Analytics:** correções de contagem e de IDs, filtros de período, conversão do Match em %, cards de total e novos mentorados, protótipo de rastreio de cadastros (só Admin).
9. **Demandas sem mentor:** o mentorado registra interesse quando não encontra mentor; a equipe é avisada e acompanha numa aba do Admin.
10. **Transcrição das mentorias (Whereby):** webhook, busca e armazenamento do texto, envio por e-mail e notificação aos participantes e ao Admin (em teste).
11. **Cadastro:** bloqueio de conta sem vínculo com comunidade, dois caminhos (link ou código), convidado de coletiva vai direto ao cadastro preenchido, pergunta "como conheceu", redes sociais e frase de apresentação.
12. **Google Agenda:** OAuth corrigido, redirect por ambiente e página pública de Termos de Uso para a verificação do Google.

---

## Desafio técnico de destaque

**Migração de taxonomia por comunidade em produção.**
- Backend workflows com **trava de execução única** (não roda duas vezes no mesmo vínculo).
- **Backup por vínculo** das escolhas antigas antes de limpar.
- Criação automática de 5 famílias e 37 conhecimentos.
- Pop-up obrigatório para o usuário reescolher os conhecimentos.
- Rodada em centenas de vínculos **sem intervenção manual e sem falhas**.

**Segurança num app já em produção.**
- Endurecimento de privacidade e do webhook de pagamentos sem quebrar as telas de RH e Admin.
- Ainda pendente (prioridade): autenticar os webhooks do Asaas e do Whereby, proteger o link da sala e os códigos de convite.

---

## Como eu trabalho no projeto

- **Test primeiro;** produção só com aprovação dos clientes, e o deploy é feito por mim.
- **Savepoint** antes de toda mudança estrutural.
- Metodologia por task: entendimento → auditoria da estrutura real → mapa de dependências → plano técnico → implementação em passos pequenos → validação → regressão entre perfis → feedback técnico → publicação autorizada.
- Decisões e pendências por escrito: documento de tasks da semana e perguntas em aberto com coluna de resposta para o cliente.
- **Desenvolvimento assistido por IA:** Claude conectado ao Bubble via MCP, escrevendo só no ambiente de teste e apenas lendo produção.

---

## Cronologia

| Período | Entregas |
|---------|----------|
| Até out/2026 | Busca e filtros de mentores; cadastro de mentor por URL; painel do RH; mentor em várias comunidades; correção do Analytics; início do OAuth do Google Agenda |
| 02–09/11/2026 | Avaliação mentor → mentorado; correção de perfis duplicados; privacidade fase 1; auditoria do pagamento; exportação de mentores; Créditos por Mentor; Google Agenda corrigido; Termos de Uso |
| 09–23/11/2026 | Mentorias coletivas (fases 1 a 7); cadastro com código; crédito por sessão; ajustes de UX do mentor; correção de avaliações sem nota; início da verificação da Meta |
| 25/11–07/12/2026 | Taxonomia por comunidade em produção (02/12); novo resgate do mentor; desativação de vínculos duplicados; Demandas sem mentor; busca ao vivo; redes sociais no perfil |
| 07–18/12/2026 | Cards de cadastros no Analytics; tag de conhecimentos pendentes; ordem dos pop-ups; exportação de participantes; transcrição (teste); protótipos de rastreio de cadastros; correção de vazamento na exportação de convidados |

## Próximos passos (após 18/12/2026)

1. Publicar a transcrição depois de validar com chamada real.
2. Rastreio de cadastros/funil em abas (só Admin).
3. Match com IA (Gemini).
4. Sessões coletivas abertas pelo mentor.
5. Homes por perfil.
6. Segurança dos webhooks, do link da sala e dos códigos de convite.
7. Cupons.

---

## Itens para currículo

- Atuo como responsável técnico da Cognitiva Brasil em uma plataforma SaaS de mentoria em Bubble, com 77 backend workflows, 42 tipos de dados e integrações com Asaas, Whereby, Google Calendar e SendGrid.
- Automatizei em produção a migração de taxonomia por comunidade, com trava de execução única e backup por vínculo, sem falhas.
- Endureci privacidade e o webhook de pagamentos (validação de valor no servidor e crédito único) sem quebrar as telas de gestão.
- Entreguei mentorias coletivas, avaliação bidirecional, crédito por sessão e um novo fluxo de resgate para mentores.
- Conduzo relatórios e reuniões semanais com os clientes, com protótipos clicáveis e decisões registradas por escrito.

## Como contar em entrevista

> "No Mais Nítido eu sou o responsável técnico de uma plataforma de mentoria feita em Bubble, pela Cognitiva Brasil. Cuido de tudo: arquitetura, segurança, migração de dados e deploy, e falo toda semana com os clientes. O caso que mais gosto é a migração de taxonomia: cada comunidade passou a ter seus próprios conhecimentos, e eu automatizei a migração com backup e trava de execução única. Rodou em produção em centenas de vínculos sem nenhuma falha."

---

## No portfólio

- **Card de projeto:** ID 5, terceiro na home (depois de B2BHotel e Fotocord). Capa: perfil do mentor.
- **Experiência:** o projeto aparece em `/experience/cognitiva`, dentro da experiência de Desenvolvedor Full Stack. Não há card próprio de "Desenvolvedor Freelancer".
- **LinkedIn:** aparece só como projeto, de 05/2026 até hoje, com outro título. Não há experiência separada.
- **Telas (11),** todas com dados fictícios da "Comunidade Horizonte", em `public/maisnitido/`:

| # | Tela | O que mostra |
|---|------|--------------|
| 1 | Cadastro com escolha de perfil | Receber ou oferecer mentorias + código da comunidade; toda conta nasce ligada a uma comunidade |
| 2 | Busca de mentores | Busca por nome ou conhecimento + Conexão Direta (match inteligente) |
| 3 | Perfil do mentor | Trajetória, frase, redes, áreas com nível, interesses e perfil comportamental; dados pessoais só para a pessoa e a administração |
| 4 | Próximas mentorias e coletiva | Sessões agendadas; coletiva com até 10 convidados e link que expira em 48h |
| 5 | Avaliação nos dois sentidos | Nota e comentário dos dois lados; nota travada depois de enviada |
| 6 | Mentorias do mentor | Próximas sessões com o perfil comportamental do mentorado e opção de cancelar |
| 7 | Carteira do mentor | Saldo, créditos recebidos e resgatados; resgate por sessão com nota fiscal |
| 8 | Gestão de participantes (RH) | Papel, cargo, status e número de mentorias; filtro, edição e CSV |
| 9 | Analytics da comunidade (RH) | Mentorias, mentores, mentorados, conhecimentos, rankings e média de avaliações |
| 10 | Mentorias executadas | Histórico com filtro de período e atalho para as avaliações |
| 11 | Área do Admin | Visão global e central de chamadas por comunidade |

**Telas que ficaram de fora:** controle de chamadas (vazio, porque as mentorias fictícias não têm sala de vídeo), central de chamadas com comunidade selecionada e a lista de mentores externos do RH.

**Stack no site:** sem ícones, porque o site não tem ícone de Bubble; a stack está descrita no texto.

---

## Cuidados antes de publicar mais detalhes

- Confirmar com os clientes se pode citar o nome da plataforma, o nome da comunidade principal e números de uso.
- Nunca publicar códigos de acesso, e-mails, telefones, IDs de usuários, ID do app ou chaves.
- Telas só com dados fictícios.
