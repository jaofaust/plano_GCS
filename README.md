# OngConecta — Gerência de Configuração de Software (GCS)

Repositório oficial do projeto **OngConecta** estruturado sob as práticas de **Gerência de Configuração de Software (GCS)** — Católica SC (Prof. Camargo).

---

## 📋 Links Rápidos para Verificação (Avaliação Prática de GCS)

| Item Avaliado | Documento / Caminho no Repositório | Identificador (IC) |
| :--- | :--- | :--- |
| **1. Plano de Gerência de Configuração (PGC)** | [`docs/PLANO_GCS.md`](./docs/PLANO_GCS.md) | `IC-DOC-001` |
| **2. Caderno de Evidências (Push recusado, Par de Revisão e Environments)** | [`docs/EVIDENCIAS_GCS.md`](./docs/EVIDENCIAS_GCS.md) | `IC-DOC-002` |
| **3. Pipeline de CI/CD (`staging` & `production`)** | [`.github/workflows/ci-cd.yml`](./.github/workflows/ci-cd.yml) | `IC-CI-001` |
| **4. Template de Pull Request (Revisão por Pares)** | [`.github/PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md) | `IC-CI-002` |
| **5. Template de Solicitação de Mudança (Issue)** | [`.github/ISSUE_TEMPLATE/solicitacao_mudanca.md`](./.github/ISSUE_TEMPLATE/solicitacao_mudanca.md) | `IC-CI-003` |
| **6. Histórico de Baselines e Versões** | [`CHANGELOG.md`](./CHANGELOG.md) | `IC-DOC-003` |

---

## 🗂️ Organização da Estrutura do Repositório

```text
plano_GCS/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── solicitacao_mudanca.md      # Template formal de Solicitação de Mudança
│   ├── workflows/
│   │   └── ci-cd.yml                   # Pipeline CI/CD com ambientes staging e production
│   └── PULL_REQUEST_TEMPLATE.md        # Checklist de revisão por pares
├── docs/
│   ├── PLANO_GCS.md                    # [IC-DOC-001] Plano de Gerência de Configuração (PGC)
│   ├── EVIDENCIAS_GCS.md               # [IC-DOC-002] Evidências práticas exigidas na avaliação
│   └── evidencias/                     # Capturas de tela das verificações no GitHub
├── src/
│   ├── assets/                         # Ativos estáticos e imagens
│   ├── components/                     # Módulos de negócio do OngConecta
│   │   ├── ui/                         # Biblioteca de componentes de interface
│   │   ├── ControleEstoque.tsx         # [IC-MOD-001] Gestão de estoque e validade FIFO
│   │   ├── RegistroDoacoes.tsx         # [IC-MOD-002] Registro e rastreabilidade de doações
│   │   ├── MontagemKits.tsx            # [IC-MOD-003] Montagem e aprovação de cestas/kits
│   │   ├── RegistroEntregas.tsx        # [IC-MOD-004] Controle de entregas às famílias
│   │   ├── DashboardsSimples.tsx       # [IC-MOD-005] Painel de indicadores e relatórios
│   │   └── FuncionaOffline.tsx         # [IC-MOD-006] Operação e sincronização offline
│   ├── lib/                            # Utilitários compartilhados
│   ├── App.tsx                         # [IC-CORE-001] Componente raiz e navegação
│   └── main.tsx                        # Inicialização da aplicação React + Vite
├── CHANGELOG.md                        # [IC-DOC-003] Registro de Baselines
├── README.md                           # [IC-DOC-004] Documentação principal do repositório
├── eslint.config.js                    # [IC-CFG-001] Configuração do ESLint
├── package.json                        # [IC-CFG-002] Dependências e scripts NPM
├── tsconfig.json                       # [IC-CFG-003] Configuração TypeScript
└── vite.config.ts                      # [IC-CFG-004] Configuração Vite
```

---

## 🔒 Governança de Configuração, Revisão e Ambientes

1. **Proteção da Branch `main`**:
   * Push direto na `main` é bloqueado para todos os usuários (incluindo administradores).
   * Qualquer alteração exige abertura de **Pull Request** a partir de uma branch de trabalho (`feat/*`, `fix/*`, `docs/*`, `ci/*`).
2. **Par de Revisão com Acesso de Escrita (`Write`)**:
   * Colaborador cadastrado em `Settings > Collaborators` com permissão **Write**, responsável por revisar e aprovar os Pull Requests antes do merge na `main`.
3. **Ambientes de CI/CD (`staging` e `production`)**:
   * **`staging`**: Deploy automático a cada integração aprovada na branch `main`.
   * **`production`**: Ambiente protegido em `Settings > Environments` com **`@jaofaust` configurado como Revisor Obrigatório (`Required reviewer`)**, exigindo aprovação manual no GitHub Actions antes da publicação em produção.

---

## 🚀 Como Executar Localmente

```bash
# 1. Instalar dependências (respeitando o lockfile)
npm ci

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção (mesmo comando validado no CI)
npm run build
```
