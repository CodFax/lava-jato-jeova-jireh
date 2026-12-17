// Erro de negócio com status HTTP e mensagem segura para mostrar ao usuário.
// Qualquer outro erro vira "Erro interno" no errorHandler (sem detalhes técnicos).
export class AppError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'AppError'
    this.status = status
  }
}
