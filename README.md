# Tech Teach Squad

Squad de agentes de IA para aprender tecnologias através de pesquisa prática e revisão.

## O que é?

O **Tech Teach Squad** é uma squad de agentes de IA que transforma o aprendizado de novas tecnologias em um processo estruturado e eficiente. Cada execução da squad cobre um tema específico, gerando:

- **Conceitos fundamentais** extraídos da documentação oficial
- **Código funcional** para praticar
- **Flashcards** para revisão com repetição espaçada

## Estrutura da Squad

A squad é composta por 3 agentes especializados:

### 1. Professor Curador (Marcos Ribeiro)
Busca a documentação oficial da tecnologia e resume os 3 conceitos fundamentais.

### 2. Engenheiro de Lab (Julia Santos)
Cria uma pasta `hands-on/` com código funcional que aplica os conceitos estudados.

### 3. Coach de Memória (Felipe Costa)
Gera flashcards com perguntas e respostas para fixação do conhecimento.

## Como Usar

### Pré-requisitos
- Node.js 18+
- NPM ou Yarn

### Executar a Squad

Diga o tema que deseja aprender:

```
"Quero aprender TypeScript Generics"
"Teach me Docker containers"
"Python async/await"
```

A squad executará automaticamente:
1. Pesquisará os conceitos
2. Criará código hands-on
3. Gerará flashcards

### Ver Resultados

Após a execução, os arquivos ficam em:

```
squads/educacao/tech-learn/agentes/tech-teach-squad/
├── _memory/
│   ├── memories.md      # Histórico de tecnologias
│   └── conceitos.md     # Conceitos do último tema
├── hands-on/
│   ├── README.md       # Tutorial do projeto
│   ├── flashcards.md   # Cards de revisão
│   └── components/     # Código funcional
└── output/
    └── step-XX.md      # Outputs de cada passo
```

## Fluxo de Trabalho

```
┌─────────────────┐
│   Usuario       │
│   Define Tema   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Professor       │
│ Curador         │──► Pesquisa documentação oficial
│ (Marcos)        │──► Extrai 3 conceitos fundamentais
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Engenheiro      │
│ de Lab          │──► Cria pasta hands-on
│ (Julia)         │──► Gera código funcional
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Coach de       │
│ Memória         │──► Cria flashcards
│ (Felipe)        │──► Organiza por dificuldade
└─────────────────┘
```

## Criar Nova Squad

Para criar uma nova squad baseada neste template:

1. Edite `squads/educacao/tech-learn/agentes/tech-teach-squad/squad.yaml`
2. Modifique os agentes em `agents/*.md`
3. Ajuste o pipeline conforme necessário

## Contribuir

Sinta-se à vontade para:
- Adicionar novos agentes
- Criar novos templates de squads
- Melhorar os flashcards
- Expandir os exemplos práticos

## Tecnologias

Este projeto foi construído com:
- **ExpxAgents** - Orquestração de agentes de IA
- **React/Next.js** - Para demonstrações práticas
- **Markdown** - Documentação clara e acessível

## Licença

MIT
