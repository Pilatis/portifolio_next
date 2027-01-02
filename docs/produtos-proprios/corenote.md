# CoreNote

**Cada nota, no lugar certo.**

| Campo | Valor |
|-------|-------|
| **Tipo** | App desktop de notas, local-first |
| **Status** | Ao vivo — Windows x64 |
| **Plataforma** | Windows x64 (instalador NSIS) |
| **Site** | https://corenotedesk.com.br/ |
| **Papel** | Criador e desenvolvedor |

## Em uma frase

App de notas para Windows: escrever, organizar, encontrar e proteger notas no próprio computador, sem conta obrigatória.

## Descrição

O CoreNote nasceu de um problema concreto: a maior parte dos apps de notas empurra conta, sincronização e servidor como caminho padrão, mesmo quando a pessoa só quer escrever com foco, ter os arquivos sob controle e proteger o que é sensível. O CoreNote é um app de notas para Windows. As notas ficam no computador, e o uso do dia a dia não exige conta nem internet.

A pessoa cria e edita notas em Markdown ou texto puro. O editor salva sozinho, aceita atalhos conhecidos e cobre títulos, formatação, listas, checklists, imagens e links com prévia. A organização fica na biblioteca: pastas, etiquetas, notas fixadas, arquivo e lixeira, com opção de restaurar ou apagar de vez.

A busca acompanha o teclado. A busca global encontra notas por título, etiqueta ou conteúdo. Dentro da nota aberta, a busca destaca o trecho. O modo foco tira a barra lateral e deixa o texto no centro, para escrever sem distração.

O cofre protege o que é sensível. A nota protegida pede a senha ao abrir, e o cofre trava sozinho depois de um tempo sem uso, sem fechar o aplicativo. Em Preferências, a pessoa pode fazer backup, exportar notas legíveis e importar arquivos de texto. Também existe uma pasta local que espelha as notas no Explorer. Se essa pasta for o OneDrive ou o Dropbox, quem replica é o próprio serviço. O CoreNote não cria conta na nuvem e não envia o texto das notas.

Em resumo: escrever, organizar, encontrar e proteger notas no próprio PC. O site oficial apresenta o produto e entrega o instalador para Windows. As notas continuam no computador de quem usa.

## Funcionalidades

- **Editor** Markdown e texto puro (TipTap): títulos, listas, checklists, imagens e links com prévia; auto-save e atalhos conhecidos.
- **Organização:** pastas aninhadas, tags, notas fixadas, arquivo e lixeira (com restauração).
- **Command Palette (Ctrl+P):** busca por título, tags e conteúdo no índice local.
- **Busca na nota (Ctrl+F):** destaca o trecho e navega entre as ocorrências.
- **Modo foco (Ctrl+Shift+F):** esconde a barra lateral e deixa só o texto.
- **Cofre:** criptografia em repouso com senha mestra, desbloqueio por nota, troca de senha e bloqueio automático por inatividade.
- **Dados:** backup, exportação, importação de `.md`/`.txt` e pasta sincronizada local (pode apontar para OneDrive ou Dropbox; quem sincroniza é o provedor).

## Pilares do produto

| Pilar | Descrição |
|-------|-----------|
| Editor | Escrever e editar notas no computador, com salvamento automático. |
| Biblioteca | Organizar as notas no próprio PC. |
| Busca | Busca global na biblioteca e busca dentro da nota aberta. |
| Modo foco | Escrever com a interface reduzida e o texto no centro. |
| Etiquetas | Marcar e filtrar notas por etiqueta. |
| Cofre | Proteger notas sensíveis com senha. |

## Visão técnica

- **Desktop:** Electron + React no renderer.
- **Domínio:** pacote `@corenote/core` com ports e use-cases, sem depender de Electron ou React (arquitetura hexagonal).
- **Armazenamento:** corpo das notas em arquivos no disco; metadados em SQLite (sql.js).
- **Criptografia:** pacote `@corenote/crypto`; chave derivada com Argon2id e AES-256-GCM; chave só no processo main.
- **Segurança do Electron:** IPC validado com Zod, `contextIsolation` e `sandbox` ligados.
- **Preparado para o futuro:** `AuthPort` e `SyncPort` já existem (hoje sem efeito) para uma sync opcional ponta a ponta em que a nuvem só veria dados cifrados.
- **Site (CoreNoteWeb):** Next.js 15 com export estático no AWS Amplify Hosting + CDN (landing com vídeo do editor, página do aplicativo, página de funcionalidades, licença, aviso do SmartScreen e downloads).
- **Distribuição:** releases no GitLab com o instalador Windows; o app consulta essa API para avisar de atualizações (instalação manual).
- **Onde ficam as notas:** `%APPDATA%\CoreNote\corenote\`. Amplify e GitLab não guardam notas.

**Stack:** Electron · React · TypeScript · Next.js · SQLite · Tailwind CSS · AWS Amplify · Git

## Telas no portfólio

1. Capa da marca
2. Demo no desktop
3. Demo do site oficial
4. Biblioteca e editor
5. Editor de texto
6. Busca na nota
7. Busca global
8. Modo foco
9. Etiquetas na barra lateral
10. Desbloquear cofre
11. Gerenciar tags
12. Trocar senha do cofre
13. Backup local
14. Site: como funciona
15. Site: recursos
16. Site: segurança
17. Site: página do aplicativo
18. Site: lightbox
19. Site: hero da homepage
20. Site: página de funcionalidades

## Como contar em entrevista

> "O CoreNote é um app de notas para Windows que eu publiquei. Ele é local-first: as notas ficam no disco, com SQLite para metadados e um cofre com AES-256 e Argon2id. Separei o domínio em um pacote sem dependência de Electron, o que deixa pronto para uma sync cifrada no futuro."
