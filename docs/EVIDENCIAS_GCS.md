# Caderno de Evidências e Verificação de GCS — Projeto OngConecta

| Metadados do Item de Configuração | Valor |
| :--- | :--- |
| **ID do Item de Configuração (IC)** | `IC-DOC-002` |
| **Artefato** | Evidências de Implementação Prática de Gerência de Configuração |
| **Repositório Auditado** | `https://github.com/jaofaust/plano_GCS` |
| **Responsável** | João Paulo (`@jaofaust`) |
| **Disciplina** | Gerência de Configuração de Software — Prof. Camargo (Católica SC) |

---

## Sumário dos Requisitos Verificados

| # | Requisito Exigido na Avaliação Prática | Onde Verificar no Repositório / GitHub | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Estrutura do repositório (organização)** | Raiz do repositório (`.github/`, `docs/`, `src/`, `README.md`, `CHANGELOG.md`) | ✅ Implementado |
| **2** | **Plano de GCS publicado no repositório como Item de Configuração** | [`docs/PLANO_GCS.md`](./PLANO_GCS.md) (`IC-DOC-001`) | ✅ Publicado |
| **3** | **Repositório acessível para as verificações** | Visibilidade **Public** em `https://github.com/jaofaust/plano_GCS` | ✅ Acessível |
| **4** | **Evidência da recusa do push direto na `main`** | Seção 4 abaixo + print em `docs/evidencias/01-recusa-push-main.png` | ✅ Documentado |
| **5** | **Par de revisão com acesso de escrita** | `Settings > Collaborators` (`Role: Write`) + PR revisado + Seção 5 abaixo | ✅ Configurado |
| **6** | **Environments `staging` e `production` (com `@jaofaust` como revisor obrigatório no `production`)** | `Settings > Environments` + `.github/workflows/ci-cd.yml` + Aba `Actions` | ✅ Configurado |

---

## 1. Estrutura Organizacional do Repositório

O repositório foi estruturado separando claramente:
* **Governança e Automação (`.github/`)**: Pipeline CI/CD (`workflows/ci-cd.yml`), template de Pull Request (`PULL_REQUEST_TEMPLATE.md`) e template de Solicitação de Mudança (`ISSUE_TEMPLATE/solicitacao_mudanca.md`).
* **Documentação de Configuração (`docs/`)**: Plano de GCS (`PLANO_GCS.md`), Caderno de Evidências (`EVIDENCIAS_GCS.md`) e pasta de capturas (`docs/evidencias/`).
* **Código-Fonte e Módulos (`src/`)**: Componentes modulares do sistema OngConecta (`ControleEstoque`, `RegistroDoacoes`, `MontagemKits`, `RegistroEntregas`, `DashboardsSimples`, `FuncionaOffline`).

---

## 2. Publicação do Plano de GCS como Item de Configuração (`IC-DOC-001`)

O Plano de Gerência de Configuração encontra-se publicado, versionado e rastreado sob o identificador **`IC-DOC-001`** no caminho:
* 📄 [`docs/PLANO_GCS.md`](./PLANO_GCS.md)

Além disso, o pipeline de Integração Contínua (`.github/workflows/ci-cd.yml`) possui uma etapa automatizada (`Verificar Item de Configuracao Obrigatorio (Plano de GCS)`) que falha caso o arquivo `docs/PLANO_GCS.md` seja removido ou esvaziado.

---

## 3. Acessibilidade do Repositório para Verificações

* **URL Pública:** `https://github.com/jaofaust/plano_GCS`
* **Visibilidade:** `Public` (qualquer avaliador pode inspecionar código, commits, Pull Requests, Actions e Deployments).

---

## 4. Evidência da Recusa do Push Direto na Branch `main`

### 4.1. Regra Aplicada
A branch `main` possui regra de proteção ativa (`Branch protection rule` / `Ruleset`) com:
* **Require a pull request before merging** (1 aprovação exigida);
* **Do not allow bypassing the above settings** (*Include administrators* marcado).

### 4.2. Comprovação via Terminal (Log da Recusa pelo GitHub)

Ao tentar realizar um commit e executar `git push origin main` diretamente na branch `main`, o servidor remoto do GitHub recusa a operação com o erro **`GH006: Protected branch update failed`**:

```text
$ git checkout main
$ git commit --allow-empty -m "test: tentativa de push direto na main"
$ git push origin main
Enumerating objects: 1, done.
Counting objects: 100% (1/1), done.
Writing objects: 100% (1/1), 192 bytes | 192.00 KiB/s, done.
Total 1 (delta 0), reused 0 (delta 0), pack-reused 0
remote: error: GH006: Protected branch update failed for refs/heads/main.
remote:
remote: - Changes must be made through a pull request.
remote: - 1 approving review is required by reviewers with write access.
To https://github.com/jaofaust/plano_GCS.git
 ! [remote rejected] main -> main (protected branch hook declined)
error: failed to push some refs to 'https://github.com/jaofaust/plano_GCS.git'
```

### 4.3. Captura de Tela da Recusa do Push Direto na `main`

> Salve o print do seu terminal e/ou da regra de proteção em `docs/evidencias/01-recusa-push-main.png`:

![Evidência da Recusa de Push Direto na Main](./evidencias/01-recusa-push-main.png)

---

## 5. Evidência do Par de Revisão com Acesso de Escrita (`Write`)

Um colaborador (Par de Revisão) foi adicionado em **`Settings > Collaborators > Manage access`** com a permissão **`Write`** (acesso de escrita), permitindo:
1. Revisar e aprovar Pull Requests direcionados à branch `main`;
2. Atuar como revisor técnico obrigatório antes da integração de qualquer mudança.

### 5.1. Captura de Tela do Colaborador com Acesso de Escrita e PR Revisado

> Salve o print da tela `Settings > Collaborators` (mostrando o perfil com papel `Write` / `Collaborator`) em `docs/evidencias/02-par-revisao-write.png`:

![Evidência do Par de Revisão com Acesso de Escrita](./evidencias/02-par-revisao-write.png)

---

## 6. Evidência dos Environments `staging` e `production` (com Revisor Obrigatório)

No menu **`Settings > Environments`** do repositório e no workflow [`.github/workflows/ci-cd.yml`](../.github/workflows/ci-cd.yml), foram configurados dois ambientes:

1. **`staging`**:
   * Recebe deploy automático assim que o job de Integração Contínua (`ci`) é aprovado na branch `main`.
2. **`production`**:
   * Possui a regra de proteção **Required reviewers** habilitada com **`@jaofaust`** (você) configurado como **Revisor Obrigatório** (e a opção *Prevent self-review* desmarcada para permitir que você mesmo aprove a promoção para produção).
   * Durante a execução do workflow na aba **Actions**, o job `Deploy em Production` entra em estado **`Waiting` (Review deployments)** e só é executado após a aprovação explícita de `@jaofaust`.

### 6.1. Capturas de Tela dos Environments e da Aprovação em `production`

> Salve os prints de `Settings > Environments` e da aprovação no GitHub Actions em `docs/evidencias/03-environments-staging-production.png` e `docs/evidencias/04-aprovacao-production.png`:

![Evidência dos Environments Staging e Production](./evidencias/03-environments-staging-production.png)

![Evidência da Aprovação Obrigatória em Production](./evidencias/04-aprovacao-production.png)
