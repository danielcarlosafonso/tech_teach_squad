# Flashcards - Git Fundamentos

## Conceitos

### O que é um repositório Git?
**Resposta:** Uma pasta monitorada pelo Git que controla o histórico de alterações dos arquivos.

---

### O que é um commit?
**Resposta:** Um snapshot (foto) do estado atual dos arquivos no repositório. Cada commit tem um hash único.

---

### O que é uma branch?
**Resposta:** Uma linha de desenvolvimento independente que permite trabalhar em funcionalidades separadas da branch principal (main).

---

## Comandos Básicos

### Como inicializar um novo repositório Git?
**Resposta:** `git init`

---

### Como clonar um repositório existente?
**Resposta:** `git clone <url-do-repositorio>`

---

### Como verificar o estado atual do repositório?
**Resposta:** `git status`

---

### Como adicionar um arquivo para o próximo commit?
**Resposta:** `git add <nome-do-arquivo>` ou `git add .` para todos

---

### Como criar um commit com mensagem?
**Resposta:** `git commit -m "sua mensagem aqui"`

---

## Ramificação

### Como criar uma nova branch?
**Resposta:** `git branch <nome-da-branch>`

---

### Como trocar de branch?
**Resposta:** `git checkout <nome-da-branch>`

---

### Como criar e trocar para uma nova branch ao mesmo tempo?
**Resposta:** `git checkout -b <nome-da-nova-branch>`

---

## Sincronização

### Como baixar alterações do repositório remoto?
**Resposta:** `git pull`

---

### Como enviar alterações para o repositório remoto?
**Resposta:** `git push`

---

### Como enviar uma nova branch para o remoto?
**Resposta:** `git push -u origin <nome-da-branch>`

---

## Merge e Resolução

### Como fazer merge de uma branch na branch atual?
**Resposta:** Primeiro vá para a branch principal (`git checkout main`), depois `git merge <nome-da-branch>`

---

## Desfazer

### Como descartar alterações locais antes do add?
**Resposta:** `git checkout -- <nome-do-arquivo>`

---

### Como remover um arquivo do stage (antes do commit)?
**Resposta:** `git reset HEAD <nome-do-arquivo>`

---

## Nível: Intermediário

### Qual a diferença entre `git merge` e `git rebase`?
**Resposta:** `git merge` une branches preservando o histórico completo. `git rebase` aplica commits da branch atual sobre outra, criando um histórico linear.

---

### O que faz o comando `git stash`?
**Resposta:** Salva alterações não commitadas temporariamente em uma área de stash, permitindo trocar de branch sem fazer commit.
