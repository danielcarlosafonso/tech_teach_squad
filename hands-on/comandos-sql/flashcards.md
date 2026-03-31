# Flashcards - comandos sql

## Flashcard 1

**Pergunta:** Qual comando SQL é usado para recuperar dados de uma tabela?

**Resposta:** SELECT - usado com cláusulas opcionais como WHERE, ORDER BY, LIMIT para filtrar e ordenar resultados.

**Dificuldade:** easy

## Flashcard 2

**Pergunta:** Qual a diferença entre INNER JOIN e LEFT JOIN?

**Resposta:** INNER JOIN retorna apenas registros que têm correspondência em ambas as tabelas. LEFT JOIN retorna todos os registros da tabela esquerda, mesmo sem correspondência na direita (preenchendo com NULL).

**Dificuldade:** medium

## Flashcard 3

**Pergunta:** O que faz a cláusula HAVING em SQL?

**Resposta:** HAVING filtra resultados após um GROUP BY, diferente do WHERE que filtra antes. É usado para condições em funções de agregação como COUNT, SUM, AVG.

**Dificuldade:** medium

## Flashcard 4

**Pergunta:** Qual a ordem de execução de uma query SQL?

**Resposta:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. O SELECT é um dos últimos a ser executado, mesmo aparecendo no início da query.

**Dificuldade:** hard

## Flashcard 5

**Pergunta:** Para que serve PRIMARY KEY em uma tabela?

**Resposta:** PRIMARY KEY identifica exclusivamente cada registro na tabela. Não pode haver valores duplicados ou nulos. Uma tabela pode ter apenas uma PRIMARY KEY.

**Dificuldade:** easy

## Flashcard 6

**Pergunta:** Qual a diferença entre DELETE e TRUNCATE?

**Resposta:** DELETE remove registros um a um e pode ser revertido com transação. TRUNCATE remove todos os registros rapidamente, resets counters e não pode ser revertido facilmente.

**Dificuldade:** medium

## Flashcard 7

**Pergunta:** O que é uma chave estrangeira (FOREIGN KEY)?

**Resposta:** FOREIGN KEY é uma coluna que referencia a PRIMARY KEY de outra tabela, criando um relacionamento entre elas. Garante integridade referencial.

**Dificuldade:** easy

## Flashcard 8

**Pergunta:** Para que serve GROUP BY?

**Resposta:** GROUP BY agrupa linhas com valores iguais em uma ou mais colunas, permitindo aplicar funções de agregação (COUNT, SUM, AVG, MAX, MIN) para cada grupo.

**Dificuldade:** medium

## Flashcard 9

**Pergunta:** Qual a diferença entre UNION e UNION ALL?

**Resposta:** UNION combina resultados e remove duplicatas. UNION ALL mantém todas as linhas incluindo duplicatas, sendo mais rápido.

**Dificuldade:** medium

## Flashcard 10

**Pergunta:** O que é uma subconsulta (subquery)?

**Resposta:** É um SELECT aninhado dentro de outro SELECT, INSERT, UPDATE ou DELETE. Pode ser usado no WHERE, FROM ou SELECT para realizar operações em etapas.

**Dificuldade:** hard