import { Etapas } from './styles'

const NOMES = ['Serviço', 'Dia', 'Horário', 'Seus dados']

/**
 * Barra de etapas do agendamento (só visual + leitura para leitor de tela).
 * `concluidas`: um booleano por etapa, na ordem de NOMES.
 */
export default function Progresso({ concluidas }) {
  const atual = concluidas.findIndex((feita) => !feita)

  return (
    <Etapas aria-label="Etapas do agendamento">
      {NOMES.map((nome, i) => (
        <li key={nome} data-feita={concluidas[i]} aria-current={i === atual ? 'step' : undefined}>
          <span className="trilho" aria-hidden="true" />
          {nome}
          {concluidas[i] && <span className="sr-only"> (concluída)</span>}
        </li>
      ))}
    </Etapas>
  )
}
