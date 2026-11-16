# Plano de Gerência de Configuração de Software (PGC) — Projeto OngConecta

| Metadados do Item de Configuração | Valor |
| :--- | :--- |
| **ID do Item de Configuração (IC)** | `IC-DOC-001` |
| **Nome do Artefato** | Plano de Gerência de Configuração de Software (PGC) |
| **Projeto** | OngConecta — Plataforma de Gestão de Doações, Estoque, Kits e Entregas |
| **Repositório Oficial** | `https://github.com/jaofaust/plano_GCS` |
| **Versão Atual** | `1.0.0` |
| **Baseline Associada** | `BL-1.0.0` |
| **Status** | Aprovado / Publicado |
| **Responsável (Gerente de GCS)** | João Paulo (`@jaofaust`) |
| **Disciplina / Professor** | Gerência de Configuração de Software — Prof. Camargo (Católica SC) |

---

## Histórico de Revisões do PGC

| Data | Versão | Descrição da Alteração | Autor | Revisor |
| :--- | :--- | :--- | :--- | :--- |
| 16/11/2026 | `1.0.0` | Publicação inicial do PGC como Item de Configuração no repositório, inclusão da política de proteção da `main`, par de revisão e pipeline CI/CD com ambientes `staging` e `production`. | `@jaofaust` | Par de Revisão |

---

## 1. Introdução e Objetivo

Este **Plano de Gerência de Configuração de Software (PGC)** estabelece as diretrizes, práticas, ferramentas, papéis e fluxos de trabalho para identificar, controlar, auditar e automatizar o ciclo de vida dos artefatos do projeto **OngConecta**, seguindo as recomendações da norma **IEEE 828** e do guia **SWEBOK**.

O próprio **PGC (`docs/PLANO_GCS.md`) é um Item de Configuração formal (`IC-DOC-001`)** publicado e mantido sob controle de versão dentro do repositório oficial do projeto, garantindo que qualquer evolução nas políticas de engenharia passe pelo mesmo rito de revisão por pares e rastreabilidade que o código-fonte.

---

## 2. Organização, Papéis e Responsabilidades

A estrutura de governança do repositório define quatro papéis essenciais:

| Papel | Responsável | Permissões no GitHub | Responsabilidades Principais |
| :--- | :--- | :--- | :--- |
| **Gerente de Configuração (GCS) & Revisor de Produção** | `@jaofaust` (Você) | `Admin` / `Required Reviewer (production)` | Definir a estrutura do repositório, manter o PGC (`IC-DOC-001`), configurar proteções de branch, gerenciar environments (`staging` e `production`) e aprovar/rejeitar deploys para `production`. |
| **Desenvolvedor / Autor** | Equipe do Projeto | `Write` | Implementar funcionalidades e correções em branches dedicadas (`feat/*`, `fix/*`, `docs/*`), abrir Pull Requests e corrigir apontamentos de revisão ou falhas de CI. |
| **Par de Revisão (Peer Reviewer)** | Colaborador Convidado | `Write` (Acesso de Escrita) | Revisar Pull Requests abertos para a branch `main`, validar conformidade com o padrão de código e o PGC, e aprovar ou solicitar mudanças antes do merge. |
| **Auditor / Verificador Externo** | Prof. Camargo / Avaliador | `Read` (Repositório Público) | Verificar a organização do repositório, a publicação do PGC, as regras de bloqueio de push direto na `main`, os colaboradores com escrita e os ambientes de deploy. |

---

## 3. Estrutura e Organização do Repositório

O repositório adota uma arquitetura de diretórios padronizada para separar claramente documentação de governança, automação de CI/CD, configurações de ferramenta e código-fonte da aplicação:

```text
plano_GCS/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── solicitacao_mudanca.md      # Template formal de Solicitação de Mudança (SM)
│   ├── workflows/
│   │   └── ci-cd.yml                   # Pipeline de CI/CD (Build, Test, Staging e Production)
│   └── PULL_REQUEST_TEMPLATE.md        # Checklist obrigatório para revisão por pares
├── docs/
│   ├── PLANO_GCS.md                    # [IC-DOC-001] Plano de Gerência de Configuração (este documento)
│   ├── EVIDENCIAS_GCS.md               # [IC-DOC-002] Roteiro e registro de evidências de auditoria
│   └── evidencias/                     # Diretório para capturas de tela das verificações de GCS
├── src/
│   ├── assets/                         # Recursos visuais e imagens estáticas
│   ├── components/                     # Módulos funcionais do OngConecta
│   │   ├── ui/                         # Componentes visuais reutilizáveis (Radix/Shadcn)
│   │   ├── ControleEstoque.tsx         # [IC-MOD-001] Gestão de lotes, validade e FIFO
│   │   ├── RegistroDoacoes.tsx         # [IC-MOD-002] Cadastro e rastreabilidade de doações
│   │   ├── MontagemKits.tsx            # [IC-MOD-003] Montagem e aprovação de cestas/kits
│   │   ├── RegistroEntregas.tsx        # [IC-MOD-004] Histórico e priorização de entregas
│   │   ├── DashboardsSimples.tsx       # [IC-MOD-005] Indicadores e exportação de relatórios
│   │   ├── FuncionaOffline.tsx         # [IC-MOD-006] Sincronização e operação offline
│   │   └── ModulePrimitives.tsx        # Primitivas compartilhadas entre módulos
│   ├── lib/
│   │   └── utils.ts                    # Funções utilitárias de estilização e formatação
│   ├── App.tsx                         # [IC-CORE-001] Roteamento e tela principal da aplicação
│   ├── main.tsx                        # Ponto de entrada React DOM
│   └── index.css                       # Estilos globais e tokens Tailwind CSS
├── CHANGELOG.md                        # [IC-DOC-003] Histórico de Baselines e Releases
├── README.md                           # [IC-DOC-004] Visão geral do projeto e guia rápido
├── eslint.config.js                    # [IC-CFG-001] Regras de análise estática de código
├── package.json                        # [IC-CFG-002] Manifesto de dependências e scripts de build
├── tsconfig.json                       # [IC-CFG-003] Configuração do compilador TypeScript
└── vite.config.ts                      # [IC-CFG-004] Configuração do bundler Vite
```

---

## 4. Identificação dos Itens de Configuração (ICs)

Todos os artefatos controlados seguem a convenção de identificação `IC-<CATEGORIA>-<SEQUENCIAL>`:

* `DOC`: Documentação de governança, arquitetura e evidências
* `CI`: Automação de integração/entrega contínua e templates do repositório
* `CFG`: Arquivos de configuração de build, lint e dependências
* `CORE` / `MOD`: Código-fonte principal e módulos funcionais de negócio

### 4.1. Catálogo de Itens de Configuração

| ID do IC | Nome do Artefato | Caminho no Repositório | Categoria | Regra de Alteração |
| :--- | :--- | :--- | :--- | :--- |
| `IC-DOC-001` | Plano de Gerência de Configuração | `docs/PLANO_GCS.md` | Documentação | Pull Request + Revisão por Par |
| `IC-DOC-002` | Caderno de Evidências de GCS | `docs/EVIDENCIAS_GCS.md` | Documentação | Pull Request + Revisão por Par |
| `IC-DOC-003` | Registro de Mudanças e Baselines | `CHANGELOG.md` | Documentação | Atualizado a cada nova Release |
| `IC-DOC-004` | Documentação Principal | `README.md` | Documentação | Pull Request + Revisão por Par |
| `IC-CI-001` | Pipeline de CI/CD GitHub Actions | `.github/workflows/ci-cd.yml` | Automação CI/CD | Pull Request + CI Verde + Revisão |
| `IC-CI-002` | Template de Pull Request | `.github/PULL_REQUEST_TEMPLATE.md` | Governança | Pull Request + Revisão por Par |
| `IC-CI-003` | Template de Solicitação de Mudança | `.github/ISSUE_TEMPLATE/solicitacao_mudanca.md` | Governança | Pull Request + Revisão por Par |
| `IC-CFG-001` | Configuração de Linter (ESLint) | `eslint.config.js` | Configuração | Pull Request + CI Verde |
| `IC-CFG-002` | Manifesto de Pacotes e Lockfile | `package.json` / `package-lock.json` | Configuração | Pull Request + CI Verde |
| `IC-CFG-003` | Configuração TypeScript | `tsconfig.json` / `tsconfig.app.json` | Configuração | Pull Request + CI Verde |
| `IC-CFG-004` | Configuração de Build Vite | `vite.config.ts` | Configuração | Pull Request + CI Verde |
| `IC-CORE-001` | Aplicação Principal e Roteador | `src/App.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-001` | Módulo Controle de Estoque | `src/components/ControleEstoque.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-002` | Módulo Registro de Doações | `src/components/RegistroDoacoes.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-003` | Módulo Montagem de Kits | `src/components/MontagemKits.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-004` | Módulo Registro de Entregas | `src/components/RegistroEntregas.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-005` | Módulo Dashboards Simples | `src/components/DashboardsSimples.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |
| `IC-MOD-006` | Módulo Operação Offline | `src/components/FuncionaOffline.tsx` | Código-Fonte | Pull Request + CI Verde + Revisão |

---

## 5. Política de Branches e Proteção da `main`

### 5.1. Modelo de Ramificação (GitHub Flow Controlado)

1. **`main` (Branch Principal / Protegida)**:
   * Contém exclusivamente código íntegro, revisado e aprovado.
   * **É estritamente proibido o `git push` direto na branch `main`** (inclusive para administradores).
2. **Branches de Trabalho (Curta Duração)**:
   * `feat/<descricao-curta>`: Novas funcionalidades (ex.: `feat/exportacao-relatorio-csv`).
   * `fix/<descricao-curta>`: Correção de defeitos (ex.: `fix/calculo-validade-fifo`).
   * `docs/<descricao-curta>`: Atualizações no PGC ou documentação (ex.: `docs/atualiza-matriz-ics`).
   * `ci/<descricao-curta>`: Evoluções no pipeline de CI/CD (ex.: `ci/adiciona-ambiente-production`).

### 5.2. Regras de Proteção da Branch `main` (Branch Protection / Ruleset)

Na configuração do repositório GitHub (`Settings > Branches`), a regra aplicada à branch `main` impõe:

* **Require a pull request before merging**: Ativado.
  * **Require approvals**: Mínimo de **1 aprovação** obrigatória do **Par de Revisão** (colaborador com permissão `Write`).
  * **Dismiss stale pull request approvals when new commits are pushed**: Ativado.
* **Require status checks to pass before merging**: Ativado (exige que o job `Integraçao Continua (Lint & Build)` passe sem erros).
* **Do not allow bypassing the above settings** (*Include administrators*): **Ativado**, garantindo que até mesmo o dono do repositório tenha o `git push origin main` recusado pelo servidor com erro `GH006: Protected branch update failed`.

---

## 6. Processo de Controle de Mudanças

Toda modificação em qualquer Item de Configuração deve percorrer o seguinte fluxo:

```mermaid
flowchart LR
    A["1. Solicitação de Mudança (Issue)"] --> B["2. Criação de Branch (feat/*, fix/*, docs/*)"]
    B --> C["3. Commits Padronizados (Conventional Commits)"]
    C --> D["4. Abertura de Pull Request para main"]
    D --> E["5. Execução Automática de CI (Lint + Build)"]
    E --> F["6. Revisão pelo Par de Revisão (Write)"]
    F --> G["7. Merge na main e Deploy Automático em Staging"]
    G --> H["8. Aprovação Obrigatória (@jaofaust) para Deploy em Production"]
```

### 6.1. Padrão de Mensagens de Commit (Conventional Commits)

* `feat: ...` — Nova funcionalidade em um módulo do OngConecta
* `fix: ...` — Correção de bug
* `docs: ...` — Alteração no `PLANO_GCS.md`, `README.md` ou `EVIDENCIAS_GCS.md`
* `ci: ...` — Alterações nos workflows do GitHub Actions
* `chore: ...` — Atualização de configurações e dependências

---

## 7. Integração Contínua, Entrega Contínua (CI/CD) e Ambientes

O pipeline automatizado está definido no Item de Configuração `.github/workflows/ci-cd.yml` (`IC-CI-001`) e opera com dois **GitHub Environments** formais configurados em `Settings > Environments`:

### 7.1. Matriz de Ambientes (`staging` e `production`)

| Ambiente (GitHub Environment) | Finalidade | Gatilho de Execução | Regra de Proteção (Protection Rules) | Revisor Obrigatório |
| :--- | :--- | :--- | :--- | :--- |
| **`staging`** | Homologação contínua e validação integrada da última versão aceita na `main`. | Automático após conclusão com sucesso do job de CI em cada push/merge na `main`. | Sem bloqueio manual (deploy contínuo após CI verde). | Não exigido (automático pós-PR) |
| **`production`** | Ambiente produtivo oficial da plataforma OngConecta. | Acionado somente após sucesso no deploy de `staging` na branch `main`. | **Required reviewers** ativado + restrição de branch apenas para `main`. | **`@jaofaust` (Você)** — aprovação manual obrigatória no GitHub Actions antes da promoção para produção. |

### 7.2. Etapas do Pipeline (`.github/workflows/ci-cd.yml`)

1. **Job 1 — `ci` (Integração Contínua — Lint, Typecheck & Build)**:
   * Executa em qualquer `push` ou `pull_request`.
   * Instala dependências de forma reprodutível (`npm ci`).
   * Valida a integridade do próprio Plano de GCS (`docs/PLANO_GCS.md` existe e não está vazio).
   * Executa análise estática (`npm run lint`).
   * Compila TypeScript e empacota o bundle de produção (`npm run build`).
   * Publica o pacote compilado (`dist/`) como artefato imutável da execução.
2. **Job 2 — `deploy-staging` (Deploy em Homologação)**:
   * Vinculado ao environment **`staging`**.
   * Baixa o artefato validado no Job 1 e realiza a publicação no ambiente de homologação.
3. **Job 3 — `deploy-production` (Deploy em Produção com Aprovação Obrigatória)**:
   * Vinculado ao environment **`production`**.
   * Fica em estado **`Waiting` (Aguardando revisão)** até que o revisor obrigatório (`@jaofaust`) aprove a promoção na interface do GitHub Actions.

---

## 8. Gestão de Baselines e Versionamento

O projeto utiliza **Versionamento Semântico (`SemVer 2.0.0` — `MAJOR.MINOR.PATCH`)**:

* **Baseline Inicial (`BL-1.0.0` / tag `v1.0.0`)**:
  * Estrutura organizacional do repositório implantada;
  * Plano de GCS (`docs/PLANO_GCS.md`) publicado;
  * Código-fonte dos 6 módulos do OngConecta integrado;
  * Pipeline CI/CD com ambientes `staging` e `production` operacional.

---

## 9. Auditoria e Verificação da Configuração

Para fins de verificação acadêmica e auditoria de qualidade, o repositório mantém acesso público de leitura e concentra todas as comprovações práticas no documento [`docs/EVIDENCIAS_GCS.md`](./EVIDENCIAS_GCS.md):

1. **Verificação da Estrutura e Publicação do PGC**: Inspeção direta da árvore do repositório e do arquivo `docs/PLANO_GCS.md`.
2. **Verificação de Acessibilidade**: Repositório configurado como **Public** em `https://github.com/jaofaust/plano_GCS`.
3. **Verificação de Recusa de Push Direto na `main`**: Tentativa de `git push origin main` bloqueada pela regra de proteção com retorno `remote: error: GH006: Protected branch update failed for refs/heads/main`.
4. **Verificação de Par de Revisão**: Listagem em `Settings > Collaborators` comprovando par revisor com permissão **Write** e histórico de Pull Request revisado.
5. **Verificação de Environments**: Configuração em `Settings > Environments` exibindo `staging` e `production` (com `@jaofaust` como **Required reviewer**) e execução registrada na aba **Actions**.
