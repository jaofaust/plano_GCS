# Changelog e Histórico de Baselines — OngConecta

Todas as mudanças notáveis e baselines formais deste projeto são documentadas neste arquivo (`IC-DOC-003`), seguindo o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/) e [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

---

## [1.0.0] - 2026-11-16 (Baseline `BL-1.0.0`)

### Adicionado
- **Governança e GCS**:
  - Publicação do **Plano de Gerência de Configuração (`docs/PLANO_GCS.md`)** como Item de Configuração formal (`IC-DOC-001`).
  - Criação do **Caderno de Evidências de GCS (`docs/EVIDENCIAS_GCS.md`)** (`IC-DOC-002`).
  - Templates padronizados de Pull Request (`.github/PULL_REQUEST_TEMPLATE.md`) e Solicitação de Mudança (`.github/ISSUE_TEMPLATE/solicitacao_mudanca.md`).
- **Automação de CI/CD (`.github/workflows/ci-cd.yml`)**:
  - Job de Integração Contínua (`ci`) com verificação do PGC, `npm ci`, lint e build de produção.
  - Job de Entrega Contínua para o environment **`staging`** (homologação automática pós-merge na `main`).
  - Job de Entrega Contínua para o environment **`production`** (com gate de aprovação obrigatória pelo revisor `@jaofaust`).
- **Módulos da Aplicação OngConecta (`src/`)**:
  - `RegistroDoacoes.tsx` (`IC-MOD-002`)
  - `ControleEstoque.tsx` (`IC-MOD-001`)
  - `MontagemKits.tsx` (`IC-MOD-003`)
  - `RegistroEntregas.tsx` (`IC-MOD-004`)
  - `DashboardsSimples.tsx` (`IC-MOD-005`)
  - `FuncionaOffline.tsx` (`IC-MOD-006`)
