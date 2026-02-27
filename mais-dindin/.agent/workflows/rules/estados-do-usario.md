---
trigger: always_on
---

# Estados do Usuário

## Estados Possíveis

| Estado              | Descrição                                          |
| ------------------- | -------------------------------------------------- |
| `CADASTRADO`        | Conta criada, e-mail ainda não verificado          |
| `ATIVO`             | Conta verificada e operacional                     |
| `BLOQUEADO`         | Conta bloqueada por excesso de tentativas de login |
| `AGUARDANDO_RESET`  | Usuário solicitou recuperação de senha             |
| `PENDENTE_EXCLUSÃO` | Usuário solicitou exclusão, em período de carência |
| `EXCLUÍDO`          | Conta removida definitivamente (irreversível)      |

## Transições Permitidas

- `CADASTRADO` → `ATIVO`: após verificação de e-mail (link válido por 15 minutos)
- `CADASTRADO` → `EXCLUÍDO`: link de verificação expirou sem confirmação
- `ATIVO` → `BLOQUEADO`: após 5 tentativas de login falhas consecutivas
- `ATIVO` → `AGUARDANDO_RESET`: usuário solicitou recuperação de senha
- `ATIVO` → `PENDENTE_EXCLUSÃO`: usuário solicitou exclusão da conta
- `BLOQUEADO` → `AGUARDANDO_RESET`: única saída do bloqueio é via recuperação de senha
- `AGUARDANDO_RESET` → `ATIVO`: após reset de senha bem-sucedido (exige novo login)
- `PENDENTE_EXCLUSÃO` → `ATIVO`: usuário cancelou exclusão dentro do prazo de 30 dias
- `PENDENTE_EXCLUSÃO` → `EXCLUÍDO`: após 30 dias sem cancelamento

## Transições PROIBIDAS

- ❌ `BLOQUEADO` → `ATIVO` diretamente (obrigatório passar por reset)
- ❌ `EXCLUÍDO` → qualquer estado (irreversível)
- ❌ Qualquer transição para usuários autenticados via Google que não possuem senha cadastrada no fluxo de recuperação padrão
