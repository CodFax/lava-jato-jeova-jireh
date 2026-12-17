import { logError } from './logger.js'

// Executa uma tarefa depois de responder ao usuário (Agenda do Google, e-mail etc.).
// Uma falha aqui nunca derruba o agendamento: só gera log.
export function runInBackground(c, context, task) {
  const promise = Promise.resolve()
    .then(task)
    .catch((error) => logError(context, error))
  try {
    c.executionCtx.waitUntil(promise)
  } catch {
    // Sem executionCtx (ex.: testes): a promise segue sozinha.
  }
}
