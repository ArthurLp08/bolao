# Placar Bolão

Um app de bolão de futebol entre amigos, feito com Next.js para praticar desenvolvimento full-stack: banco de dados, autenticação, validação no servidor, autorização e regras de negócio reais.

**Demo ao vivo:** https://placarbolao.vercel.app

![Home do Placar Bolão](./docs/home.jpg)

## Como funciona

1. Você cria uma conta e um bolão (ou entra em um pelo código de convite).
2. O dono cadastra os jogos.
3. Cada participante palpita o placar até o início da partida.
4. Depois do jogo, o dono lança o resultado e o ranking é atualizado.

### Regras de pontuação

| Situação | Pontos |
|---|---|
| Placar exato | 5 |
| Acertou só o vencedor ou o empate | 3 |
| Errou | 0 |

Desempate no ranking: mais placares exatos.

### Regras do bolão

- O palpite **trava** quando o jogo começa.
- Palpites dos outros só ficam **visíveis depois do início** do jogo.
- Só o **dono** cadastra jogos e lança resultados.
- Só **membros** acessam o bolão.

## Funcionalidades

- Cadastro e login com email e senha
- Criação de bolões com código de convite
- Entrada em bolões por código
- Cadastro de jogos (somente dono)
- Palpites com atualização (upsert)
- Resultado dos jogos (somente dono)
- Ranking calculado na leitura
- Dados de exemplo (seed) para testes

## Stack

| Tecnologia | Por que está aqui |
|---|---|
| Next.js (App Router) + TypeScript | Rotas, Server Components e Server Actions |
| Tailwind CSS | Estilização |
| PostgreSQL (Neon) | Banco de dados |
| Drizzle ORM | Schema tipado e consultas |
| Better Auth | Cadastro, login e sessões |
| Zod | Validação, usada no formulário e no servidor |
| React Hook Form | Formulários com erros por campo |
| Vitest + Testing Library | Testes unitários e de componente |

## Como rodar

```bash
git clone https://github.com/ArthurLp08/<nome-do-repositorio>
cd <nome-do-repositorio>
npm install
```

Crie um `.env.local`:

```
DATABASE_URL="sua-connection-string-do-neon"
BETTER_AUTH_SECRET="uma-string-longa-e-aleatoria"
BETTER_AUTH_URL="http://localhost:3000"
```

Crie as tabelas e rode:

```bash
npm run db:push
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Testes

```bash
npm test
```

Cobertura: `calculatePoints`, `buildRanking`, os schemas Zod (`predictionSchema`, `matchSchema`) e as regras de validação.

## Decisões técnicas

**Validação nos dois lados.**
O mesmo schema Zod valida no navegador (React Hook Form) e no servidor (Server Actions). <explique por que a validação do servidor é a que garante a segurança>

**Autorização dentro de cada action e consulta.**
Esconder um botão é só conforto: qualquer pessoa pode chamar uma Server Action direto. Por isso cada action busca o dono e a participação **no banco** e nunca confia em `userId`, `ownerId` ou `poolId` vindos do cliente.

**Privacidade na consulta, não no JSX.**
Os palpites dos outros só saem do banco depois do início do jogo (filtro `OR` na consulta). Se fossem escondidos só na tela, apareceriam na aba Network.

**Lógica de pontuação e ranking como funções puras.**
`calculatePoints` e `buildRanking` não conhecem o banco nem o React, o que as torna fáceis de testar. <explique por que o ranking é calculado na leitura e não gravado no banco>

**Upsert nos palpites.**
`onConflictDoUpdate` no par `(userId, matchId)` é atômico e evita duplicidade mesmo com requisições simultâneas, além do `unique` no banco.

**Entrada por código com `onConflictDoNothing`.**
Entrar duas vezes no mesmo bolão não gera erro nem linha duplicada.

**Server Components lendo o banco direto, dentro de `<Suspense>`.**
Com Cache Components, leituras dinâmicas (banco, sessão, `params`) precisam estar em `<Suspense>`. <explique o benefício: a parte estática chega instantânea>

**O que escolhi não testar.**
Wrappers finos de consulta e estilos. <explique o critério: testar lógica e fluxos do usuário>

## Limitações conhecidas

- O driver `neon-http` não suporta transações: criar um bolão e inserir o dono em `members` são operações separadas.
- O código de convite (8 caracteres) não trata colisão nem expira.
- Qualquer pessoa com o código entra, sem aprovação do dono.
- Nomes de usuário repetidos não se distinguem no ranking.
- Horários são exibidos em um fuso fixo (America/Fortaleza).
- Resultados são lançados manualmente pelo dono (sem API de placares).

## Próximos passos

- Migrações versionadas (`drizzle-kit generate` e `migrate`)
- Teste end-to-end com Playwright
- Resultados automáticos via API
- Vários campeonatos por bolão

## Créditos

Projeto de estudo, sem fins comerciais.
