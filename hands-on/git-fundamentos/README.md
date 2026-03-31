# Git: Principais Comandos e Conceitos

## 3 Conceitos Fundamentais

### 1. Repositório e Commit
- **Repositório (repo)**: Pasta monitorada pelo Git
- **Commit**: Snapshot/salvamento das alterações
- Cada commit tem um identificador único (hash)

### 2. Ramificação (Branch)
- Branch = linha de desenvolvimento independente
- Permite trabalhar em funcionalidades separadas
- `main` ou `master` = branch principal

### 3. merge e Pull Request
- **Merge**: Unir branchs
- **Pull Request (PR)**: Proposta de merge com revisão

---

## Comandos Essenciais

### Configuração Inicial
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### Criar/Clonar Repositório
```bash
# Criar novo repositório
git init

# Clonar repositório existente
git clone https://github.com/usuario/repo.git
```

### Verificar Status
```bash
git status          # Ver estado atual
git log            # Ver histórico de commits
git diff           # Ver alterações não salvas
```

### Adicionar e Commitar
```bash
# Adicionar arquivo específico
git add arquivo.txt

# Adicionar todas as alterações
git git add .

# Commit com mensagem
git commit -m "Mensagem do commit"
```

### Ramificação
```bash
# Listar branches
git branch

# Criar nova branch
git branch nome-da-branch

# Trocar de branch
git checkout nome-da-branch

# Criar e trocar (atalho)
git checkout -b nova-branch

# Deletar branch
git branch -d nome-da-branch
```

### Sincronização
```bash
# Baixar alterações do remoto
git pull

# Enviar alterações para remoto
git push

# Enviar branch para remoto
git push -u origin nome-da-branch
```

### Merge
```bash
# Estar na branch principal
git checkout main

# Fazer merge de outra branch
git merge nome-da-branch
```

### Desfazer Alterações
```bash
# Descartar alterações locais (antes do add)
git checkout -- arquivo.txt

# Remover do stage (antes do commit)
git reset HEAD arquivo.txt

# Desfazer último commit (mantendo alterações)
git reset --soft HEAD~1
```

---

## Fluxo de Trabalho Típico

```bash
# 1. Clone ou init
git clone https://github.com/projeto/repo.git
cd repo

# 2. Criar branch para nova funcionalidade
git checkout -b minha-feature

# 3. Fazer alterações e salvar
git add .
git commit -m "Adiciona nova funcionalidade"

# 4. Enviar para remoto
git push -u origin minha-feature

# 5. Criar Pull Request no GitHub/GitLab
```

---

## Atalhos Úteis

```bash
# Status resumido
git status -s

# Ver branches remotos
git branch -r

# Ver último commit de cada branch
git branch -v

# Adicionar e commitar em um comando
git commit -am "Mensagem"
```
