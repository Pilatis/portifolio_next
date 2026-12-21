# Princípios de engenharia

Não é uma lista de tecnologias: são **decisões e hábitos** que aplico nos projetos.
No site, os 3 primeiros aparecem na home; a página `/principles` mostra todos.

| # | Princípio | Categoria | Palavras-chave |
|---|-----------|-----------|----------------|
| 1 | Separação clara de responsabilidades | Arquitetura | Clean Architecture, SRP, modularização |
| 2 | Arquitetura RESTful e contratos bem definidos | Backend | REST, Spring Boot, contratos de API |
| 3 | Controle de acesso baseado em roles | Segurança | RBAC, autorização, JWT |
| 4 | Frontend estruturado e escalável | Frontend | React, Next.js, componentização |
| 5 | Persistência e modelagem de dados consistentes | Banco de Dados | PostgreSQL, modelagem relacional |
| 6 | Infraestrutura e deploy em nuvem | DevOps | AWS, cloud, deploy |
| 7 | Código limpo e padrões de qualidade | Qualidade | Clean Code, testes, manutenibilidade |
| 8 | Geração de relatórios e exportação de dados | Backend | PDF, CSV, XLSX |
| 9 | Performance e otimização de consultas | Banco de Dados | Índices, queries, N+1 |

## Descrições

1. **Separação clara de responsabilidades** — camadas bem divididas (controller, service, repository), com menos acoplamento e mais facilidade de manter, testar e evoluir.
2. **Arquitetura RESTful e contratos bem definidos** — rotas padronizadas, versionamento e contratos estáveis para uma integração previsível entre front e back.
3. **Controle de acesso baseado em roles** — permissões por papel no backend, cada tipo de usuário acessa só o que pode.
4. **Frontend estruturado e escalável** — componentes reutilizáveis, lógica separada da apresentação e pastas organizadas por domínio.
5. **Persistência e modelagem de dados consistentes** — modelagem relacional com integridade, normalização e consultas eficientes, usando PostgreSQL.
6. **Infraestrutura e deploy em nuvem** — ambientes separados (homologação e produção) e variáveis e credenciais gerenciadas com segurança.
7. **Código limpo e padrões de qualidade** — nomes claros, funções com responsabilidade única, estrutura modular e testes para reduzir débito técnico.
8. **Geração de relatórios e exportação de dados** — relatórios padronizados em PDF, CSV e XLSX, com contratos definidos e reuso de dados.
9. **Performance e otimização de consultas** — índices adequados, sem N+1 nem consultas pesadas, acompanhando o tempo de resposta e a carga no banco.
