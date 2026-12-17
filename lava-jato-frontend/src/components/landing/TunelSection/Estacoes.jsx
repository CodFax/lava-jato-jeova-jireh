import { ESTACOES_TUNEL } from '../../../constants/tunel'
import { ListaEstacoes, Estacao } from './styles'

// Legenda das etapas: cada uma acende e enche a barra enquanto o seu arco passa pelo carro.
export default function Estacoes() {
  return (
    <ListaEstacoes aria-label="Etapas da lavagem">
      {ESTACOES_TUNEL.map((estacao, i) => (
        <Estacao key={estacao.id} $cor={estacao.cor} style={{ '--k': `var(--x${i + 1})` }}>
          <span className="numero" aria-hidden="true">{estacao.numero}</span>
          <span className="texto">
            <b>{estacao.nome}</b>
            <small>{estacao.descricao}</small>
          </span>
          <span className="barra" aria-hidden="true" />
        </Estacao>
      ))}
    </ListaEstacoes>
  )
}
